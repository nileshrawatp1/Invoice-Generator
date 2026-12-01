import { useFormContext, type Path } from "react-hook-form";
import type { ChangeEvent } from "react";
import type { CustomerFormData } from "../constants/FormTypes";

interface FormInputProps {
    fieldName: Path<CustomerFormData>,
    label: string,
    inputType?: string,
    className?: string,
    wrapClassName?: string,
    symbolClassName?: string,
    symbol?: string,
    placeholder?: string,
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void,
}

export default function FormInput({
    fieldName,
    label,
    inputType = "text",
    className = "col",
    wrapClassName,
    symbolClassName,
    symbol,
    placeholder,
    onChange,
}: FormInputProps) {
    const { register, getFieldState, formState } = useFormContext<CustomerFormData>();
    const fieldError = getFieldState(fieldName, formState).error;
    const registration = register(
        fieldName,
        inputType === 'number' ? { valueAsNumber: true } : undefined
    );

    return (
        <div className={className}>
            <label htmlFor={fieldName}>{label}</label>
            <div className={wrapClassName ? wrapClassName : undefined}>
                <input
                    id={fieldName}
                    type={inputType}
                    {...registration}
                    onChange={(event) => {
                        void registration.onChange(event);
                        onChange?.(event);
                    }}
                    placeholder={placeholder}
                />
                <span className={symbolClassName ? symbolClassName : undefined}>{symbol}</span>
            </div>
            {fieldError && <p className="error">
                {String(fieldError.message || 'Field Is Required')}
            </p>}
        </div>
    )
}
