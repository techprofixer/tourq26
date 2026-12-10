"use client";

import { useId } from "react";
import { ADMIN_INPUT_CLASS } from "@/components/admin/form-styles";

/** Labelled single-line / multi-line text field used across the admin content forms. */
export function TextField({
  label,
  value,
  onChange,
  textarea,
  rows = 3,
  placeholder,
  type = "text",
  hint,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
  type?: string;
  hint?: string;
  /** Applied to the wrapper (e.g. grid spans). */
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-foreground/90">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          placeholder={placeholder}
          className={ADMIN_INPUT_CLASS}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={ADMIN_INPUT_CLASS}
        />
      )}
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
