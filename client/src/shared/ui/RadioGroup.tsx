import { useId, type ReactNode } from "react";

export interface RadioOption<T = string> {
  value: T;
  label: string;
  mobileLabel?: string;
  mobileIcon?: ReactNode;
  disabled?: boolean;
}

interface RadioGroupProps<T = string> {
  label: string;
  name: string;
  options: RadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  required?: boolean;
  className?: string;
  labelClassName?: string;
}

export const RadioGroup = <T = string,>({
  label,
  name,
  options,
  value,
  onChange,
  className,
  labelClassName,
  required = false,
}: RadioGroupProps<T>) => {
  const id = useId();
  return (
    <fieldset
      className={`radio-group-container flex items-center lg:flex-col lg:items-start ${className ? " " + className : ""}`}
    >
      <label
        id={`${name}-label`}
        className={`text-lg font-medium mr-2 text-gray-700 dark:text-gray-100 ${labelClassName ? " " + labelClassName : ""}`}
      >
        {label}
        {required && <span className="required-asterisk">*</span>}
      </label>
      <div
        className={`radio-options inline-flex gap-[15px] horizontal-layout h-[40px]`}
        role="radiogroup"
        aria-labelledby={`${name}-label`}
      >
        {options.map((option) => (
          <label
            key={option.value as string}
            htmlFor={`${id}-${String(option.value)}`}
            className={`radio-label cursor-pointer flex gap-2 items-center ${option.disabled ? "disabled" : ""}`}
          >
            <input
              id={`${id}-${String(option.value)}`}
              type="radio"
              name={name}
              value={option.value as string}
              checked={value === option.value}
              onChange={() => {
                onChange(option.value);
              }}
              disabled={option.disabled}
              className="radio-input cursor-pointer"
              aria-checked={value === option.value}
            />
            {option.mobileIcon && <span className="lg:hidden" aria-hidden="true">{option.mobileIcon}</span>}
            {option.mobileLabel ? (
              <>
                <span className="lg:hidden">{option.mobileLabel}</span>
                <span className="hidden lg:inline">{option.label}</span>
              </>
            ) : option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
};
