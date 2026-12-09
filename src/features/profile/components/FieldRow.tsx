import type { ReactNode } from "react";

type FieldRowProps = {
  label: string;
  /** id контрола всередині — тоді підпис стає справжнім <label>. */
  fieldId?: string;
  children: ReactNode;
};

export default function FieldRow({ label, fieldId, children }: FieldRowProps) {
  return (
    <div>
      <dt className="text-label">
        {fieldId ? <label htmlFor={fieldId}>{label}</label> : label}
      </dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
