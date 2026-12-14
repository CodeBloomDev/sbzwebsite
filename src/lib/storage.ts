import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, open, rm } from "node:fs/promises";
import { isAbsolute, resolve } from "node:path";

const maxUploadBytes = 10 * 1024 * 1024;
const storedFilename =
  /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\.(jpg|png|gif|webp)$/;

function uploadDirectory() {
  const directory = process.env.UPLOAD_DIR;
  if (!directory || (process.env.NODE_ENV === "production" && !isAbsolute(directory))) {
    throw new Error(
      "Set UPLOAD_DIR to the upload directory. Production requires an absolute path.",
    );
  }
  return resolve(directory);
}

function imageExtension(bytes: Buffer, mimeType: string) {
  switch (mimeType) {
    case "image/jpeg":
      if (bytes.subarray(0, 3).equals(Buffer.from("ffd8ff", "hex"))) return "jpg";
      break;
    case "image/png":
      if (bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) return "png";
      break;
    case "image/gif":
      if (["GIF87a", "GIF89a"].includes(bytes.toString("latin1", 0, 6))) return "gif";
      break;
    case "image/webp":
      if (bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP")
        return "webp";
      break;
  }
  throw new Error("Upload a JPEG, PNG, GIF, or WebP with a matching MIME type.");
}

export async function saveUpload(file: File) {
  if (file.size < 1 || file.size > maxUploadBytes) {
    throw new Error("Upload must be between 1 byte and 10 MiB.");
  }

  const directory = uploadDirectory();
  const baseUrl = process.env.UPLOAD_BASE_URL?.replace(/\/+$/, "");
  if (!baseUrl || !/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+$/.test(baseUrl)) {
    throw new Error("UPLOAD_BASE_URL must be a root-relative directory such as /uploads.");
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const extension = imageExtension(bytes, file.type);
  const filename = `${randomUUID()}.${extension}`;
  const path = resolve(directory, filename);

  await mkdir(directory, { recursive: true });
  const handle = await open(path, "wx", 0o644);
  try {
    try {
      await handle.writeFile(bytes);
    } finally {
      await handle.close();
    }
  } catch (error) {
    await rm(path, { force: true });
    throw error;
  }

  return { filename, url: `${baseUrl}/${filename}`, mimeType: file.type, sizeBytes: bytes.length };
}

export async function deleteUpload(filename: string) {
  if (!storedFilename.test(filename)) {
    throw new Error("Invalid upload filename.");
  }
  await rm(resolve(uploadDirectory(), filename), { force: true });
}
