import { ReactElement, ReactNode, cloneElement, isValidElement, useId } from 'react'
import FormError from './FormError'

interface FormFieldProps {
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: ReactNode
  className?: string
}

export default function FormField({ 
  label, 
  required = false, 
  error, 
  hint, 
  children, 
  className = '' 
}: FormFieldProps) {
  // tie the label to the control, so the field can be found by its label
  const generatedId = useId()
  const control = isValidElement(children) ? (children as ReactElement<{ id?: string; 'aria-invalid'?: boolean }>) : null
  const controlId = control?.props.id ?? generatedId

  return (
    <div className={className}>
      <label htmlFor={control ? controlId : undefined} className="mb-1.5 block text-xs font-semibold text-[var(--workspace-muted)]">
        {label}
        {required && <span className="text-[var(--tint-red-ink)] ml-1">*</span>}
      </label>
      {control ? cloneElement(control, { id: controlId, 'aria-invalid': error ? true : undefined }) : children}
      {error && <FormError message={error} />}
      {hint && !error && (
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{hint}</p>
      )}
    </div>
  )
}
