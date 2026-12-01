import type { ChangeEventHandler, InputHTMLAttributes, ReactNode } from 'react'

type FormFieldProps = {
  id: string
  type?: string
  placeholder?: string
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
  icon?: ReactNode
  trailing?: ReactNode
  error?: string
} & Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'onChange' | 'id'
>

export default function FormField({
  id,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  icon,
  trailing,
  error,
  ...rest
}: FormFieldProps) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="relative block">
        {icon && (
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-(--dark-grey)">
            {icon}
          </span>
        )}
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full rounded-2xl border border-(--grey) bg-(--grey)/40 py-3.5 text-(--black) outline-none transition placeholder:text-(--dark-grey) focus:border-(--red) focus:border-[2px] text-placeholder
            focus:bg-white ${
            icon ? 'pl-12' : 'pl-4'
          } ${trailing ? 'pr-12' : 'pr-4'}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
        {trailing && (
          <span className="absolute top-1/2 right-4 -translate-y-1/2">
            {trailing}
          </span>
        )}
      </label>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1 px-2 text-sm font-medium text-(--red)"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
}
