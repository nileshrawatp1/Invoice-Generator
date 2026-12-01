import FormInput from "./FormInput";
import { useFormContext, useWatch } from "react-hook-form";
import type { CustomerFormData } from "../constants/FormTypes";

export function Signature() {
    const { control, setValue } = useFormContext<CustomerFormData>();
    const formVals = useWatch({ control });

    const editSignature = () => {
        setValue("openSignature", true)
    }

    return (
        <div className="form-section">
            <div className="row signature">
                <FormInput
                    fieldName="addStamp"
                    label="Add Stamp"
                    inputType="checkbox"
                    className="signature-option"
                />
                <FormInput
                    fieldName="addSignature"
                    label="Add Signature"
                    inputType="checkbox"
                    className="signature-option"
                    onChange={(event) => {
                        if (event.target.checked && !formVals.usersSignature) {
                            setValue("openSignature", true);
                        }
                    }}
                />
                    <button
                        className="openSignatureModalBtn"
                        type="button"
                        onClick={editSignature}>
                        ✍ Draw / Edit Signature
                    </button>
            </div>
        </div>
    )
}
