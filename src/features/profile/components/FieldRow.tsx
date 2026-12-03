import type { ReactNode } from "react";

type FieldRowProps = {
  label: string;
  /** id контрола всередині — тоді підпис стає справжнім <label>. */
  fieldId?: string;
  children: ReactNode;
};

export default function FieldRow({ label, fieldId, children }: FieldRowProps) {
  return (
    <div className="py-2 first:pt-0">
      <dt className="text-label text-[color:var(--dark-grey)]">
        {fieldId ? <label htmlFor={fieldId}>{label}</label> : label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}
