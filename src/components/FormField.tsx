"use client";

import { useId } from "react";

/** Labelled text input with inline error, shared by the public contact and audit forms. */
export default function FormField({
  id,
  label,
  type = "text",
  required = false,
  autoComplete,
  value,
  onChange,
  placeholder,
  error,
  className,
  inputClassName = "",
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  /** Wrapper class (e.g. grid span). */
  className?: string;
  /** Extra classes for the `<input>`. */
  inputClassName?: string;
}) {
  const errorId = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mono-label block">
        {label}
        {required ? <span className="ml-1 text-foreground">*</span> : null}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`text-input mt-2 ${inputClassName}`.trim()}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        style={error ? { borderColor: "var(--app-destructive)" } : undefined}
      />
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-[13px] text-[color:var(--app-destructive)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
