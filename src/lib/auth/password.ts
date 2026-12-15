import "server-only";

import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

// OWASP-equivalent scrypt cost (N=2^15, r=8, p=3) using 32 MiB per hash, which fits shared hosting limits.
const KEY_LENGTH = 64;
const COST = { N: 2 ** 15, r: 8, p: 3 };
const MAX_MEMORY = 64 * 1024 * 1024;

function deriveKey(password: string, salt: Buffer, options: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(
      password.normalize("NFKC"),
      salt,
      KEY_LENGTH,
      { ...options, maxmem: MAX_MEMORY },
      (error, key) => (error ? reject(error) : resolve(key)),
    );
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await deriveKey(password, salt, COST);
  return ["scrypt", COST.N, COST.r, COST.p, salt.toString("base64"), key.toString("base64")].join(
    "$",
  );
}

export async function verifyPassword(password: string, storedHash: string) {
  const [scheme, n, r, p, salt, key] = storedHash.split("$");
  const options = { N: Number(n), r: Number(r), p: Number(p) };
  if (
    scheme !== "scrypt" ||
    !salt ||
    !key ||
    !Object.values(options).every((value) => Number.isSafeInteger(value) && value > 0)
  ) {
    return false;
  }

  const expected = Buffer.from(key, "base64");
  if (expected.length !== KEY_LENGTH) return false;
  const actual = await deriveKey(password, Buffer.from(salt, "base64"), options);
  return timingSafeEqual(actual, expected);
}

let dummyHash: Promise<string> | undefined;

// Spends the same time as a real check so unknown emails can't be detected by response timing.
export async function verifyDummyPassword(password: string) {
  dummyHash ??= hashPassword(randomBytes(16).toString("hex"));
  await verifyPassword(password, await dummyHash);
}
