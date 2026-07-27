import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { CharacterCounter } from "@/components/ui/character-counter";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  full?: boolean;
  help?: string;
}

export function TextField({ label, error, full, help, id, ...props }: TextFieldProps) {
  const fieldId = id ?? props.name;
  const errorId = error && fieldId ? `${fieldId}-error` : undefined;

  return (
    <label className={`field${full ? " field-full" : ""}`} htmlFor={fieldId}>
      <span>{label}</span>
      <input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        {...props}
      />
      {help && <small className="field-help">{help}</small>}
      {error && (
        <small className="field-error" id={errorId} role="alert">
          {error}
        </small>
      )}
    </label>
  );
}

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  maxLength: number;
  error?: string;
  help?: string;
}

export function TextAreaField({
  label,
  maxLength,
  error,
  help,
  id,
  value,
  ...props
}: TextAreaFieldProps) {
  const fieldId = id ?? props.name;
  const errorId = error && fieldId ? `${fieldId}-error` : undefined;
  const length = typeof value === "string" ? value.length : 0;

  return (
    <label className="field field-full" htmlFor={fieldId}>
      <span>{label}</span>
      <textarea
        id={fieldId}
        value={value}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        {...props}
      />
      <span className="field-helper">
        <span>{help}</span>
        <CharacterCounter current={length} max={maxLength} />
      </span>
      {error && (
        <small className="field-error" id={errorId} role="alert">
          {error}
        </small>
      )}
    </label>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="checkbox-field">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}
