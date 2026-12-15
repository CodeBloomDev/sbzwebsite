"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type ReactNode,
  type SubmitEvent,
} from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import type { ActionResult } from "@/lib/action-result";
import { cn } from "@/lib/utils";

type FormAction = (state: ActionResult | null, formData: FormData) => Promise<ActionResult>;

export function ActionForm({
  action,
  submitLabel,
  pendingLabel = "Saving…",
  successMessage,
  confirmMessage,
  resetOnSuccess = false,
  variant,
  className,
  children,
}: {
  action: FormAction;
  submitLabel: string;
  pendingLabel?: string;
  successMessage?: string;
  confirmMessage?: string;
  resetOnSuccess?: boolean;
  variant?: ButtonProps["variant"];
  className?: string;
  children?: ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success && resetOnSuccess) formRef.current?.reset();
  }, [state, resetOnSuccess]);

  // Submitting manually keeps typed values after a failed attempt instead of React's automatic form reset.
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (confirmMessage && !window.confirm(confirmMessage)) return;
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={cn("space-y-4", className)}>
      {children}
      {state?.success === false && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      {state?.success && successMessage && (
        <p role="status" className="text-sm text-emerald-700">
          {successMessage}
        </p>
      )}
      <Button type="submit" variant={variant} disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </Button>
    </form>
  );
}
