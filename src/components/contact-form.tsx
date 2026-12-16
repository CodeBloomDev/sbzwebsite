"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Toaster, toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";

const button =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition hover:opacity-90";
const field = "mt-1 block w-full rounded-sm border p-2 text-base focus:outline-primary";

export function ContactFormButton({
  label = "Request a Quote",
  product,
}: {
  label?: string;
  product?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={button}>
        {label} <ArrowUpRight size={16} />
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto">
        <DialogTitle className="font-display text-3xl">{label}</DialogTitle>
        <DialogDescription>Preview only. This form does not send your details.</DialogDescription>
        <ContactForm
          product={product}
          onPreview={() => {
            setOpen(false);
            toast.success("Request sent");
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

export function ContactForm({
  product,
  onPreview,
  recipient,
}:
  | { product?: string; onPreview: () => void; recipient?: never }
  | { recipient: string; product?: never; onPreview?: never }) {
  return (
    <form
      method="post"
      className="grid gap-4 text-sm"
      onSubmit={(event) => {
        event.preventDefault();
        for (const el of event.currentTarget.querySelectorAll<
          HTMLInputElement | HTMLTextAreaElement
        >("input,textarea")) {
          if (!el.value.trim()) {
            el.setCustomValidity("Enter a value.");
            el.reportValidity();
            return;
          }
        }
        if (onPreview) {
          onPreview();
          return;
        }
        const data = new FormData(event.currentTarget);
        const body = Array.from(data, ([key, value]) => `${key}: ${value}`).join("\r\n");
        window.location.href = `mailto:${recipient}?subject=Supply%20inquiry&body=${encodeURIComponent(body)}`;
      }}
      onInput={(event) => (event.target as HTMLInputElement).setCustomValidity("")}
    >
      <label>
        Name
        <input required name="Name" autoComplete="name" className={field} />
      </label>
      <label>
        Email
        <input type="email" required name="Email" autoComplete="email" className={field} />
      </label>
      <label>
        Company Name
        <input required name="Company Name" autoComplete="organization" className={field} />
      </label>
      <label>
        Description
        <textarea required name="Description" rows={4} defaultValue={product} className={field} />
      </label>
      <button className={button}>{onPreview ? "Send request" : "Send message"}</button>
    </form>
  );
}

export function ContactFormNotifications() {
  return <Toaster />;
}
