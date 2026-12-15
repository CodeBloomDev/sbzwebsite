import type { ComponentProps } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROLE_LABELS, ROLES, type Role } from "@/lib/auth/roles";
import { PASSWORD_MIN_LENGTH } from "@/lib/auth/schemas";

export function Field({
  id,
  label,
  hint,
  ...inputProps
}: { id: string; label: string; hint?: string } & ComponentProps<typeof Input>) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} {...inputProps} />
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function NewPasswordFields({ label = "Password" }: { label?: string }) {
  return (
    <>
      <Field
        id="password"
        label={label}
        type="password"
        autoComplete="new-password"
        minLength={PASSWORD_MIN_LENGTH}
        maxLength={128}
        required
        hint={`At least ${PASSWORD_MIN_LENGTH} characters.`}
      />
      <Field
        id="confirmPassword"
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        required
      />
    </>
  );
}

export function RoleField({
  defaultValue,
  locked = false,
}: {
  defaultValue: Role;
  locked?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="role">Role</Label>
      {locked && <input type="hidden" name="role" value={defaultValue} />}
      <select
        id="role"
        name={locked ? undefined : "role"}
        defaultValue={defaultValue}
        disabled={locked}
        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
      >
        {ROLES.map((role) => (
          <option key={role} value={role}>
            {ROLE_LABELS[role]}
          </option>
        ))}
      </select>
      <p className="text-xs text-muted-foreground">
        {locked
          ? "You can't change your own role."
          : "Admins can do everything. Members can do everything except manage users and roles."}
      </p>
    </div>
  );
}
