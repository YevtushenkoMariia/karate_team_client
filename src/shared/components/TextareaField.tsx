import type { ReactNode, TextareaHTMLAttributes } from "react";

type TextareaFieldProps = {
  id: string;
  label?: ReactNode;
  hint?: string;
  error?: string;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Багаторядкове поле в стилі FormField. */
export default function TextareaField({
  id,
  label,
  hint,
  error,
  rows = 4,
  className,
  ...rest
}: TextareaFieldProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1 block px-2 text-small-bold text-(--dark-grey)"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        name={id}
        rows={rows}
        className={`w-full rounded-2xl border border-(--grey) bg-(--grey)/40 px-4 py-3 text-placeholder text-(--black) outline-none transition placeholder:text-(--dark-grey) focus:border-[2px] focus:border-(--red) focus:bg-white disabled:opacity-60 ${className ?? ""}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        {...rest}
      />
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1 px-2 text-sm font-medium text-(--red)"
          role="alert"
        >
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1 px-2 text-sm text-(--dark-grey)">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
