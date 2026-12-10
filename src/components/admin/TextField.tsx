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
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground/90">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          placeholder={placeholder}
          className={ADMIN_INPUT_CLASS}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={ADMIN_INPUT_CLASS}
        />
      )}
    </div>
  );
}
