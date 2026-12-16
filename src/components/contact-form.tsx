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
        <form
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
            setOpen(false);
            toast.success("Request sent");
          }}
          onInput={(event) => (event.target as HTMLInputElement).setCustomValidity("")}
        >
          <label>
            Name
            <input required autoComplete="name" className={field} />
          </label>
          <label>
            Email
            <input type="email" required autoComplete="email" className={field} />
          </label>
          <label>
            Company Name
            <input required autoComplete="organization" className={field} />
          </label>
          <label>
            Description
            <textarea required rows={4} defaultValue={product} className={field} />
          </label>
          <button className={button}>Send request</button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function ContactFormNotifications() {
  return <Toaster />;
}
