import { useRef } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import type { CustomerFormData } from '../constants/FormTypes';
import SignatureCanvas from "react-signature-canvas";
import "../styles/signature.css";



export const SignatureModal = () => {
    const { control, setValue } = useFormContext<CustomerFormData>();
    const formVals = useWatch({ control });
    const signatureCanvasRef = useRef<SignatureCanvas | null>(null);

    const cancelSignature = () => {
        setValue("openSignature", false);
        if (!formVals.usersSignature) {
            setValue("addSignature", false);
        }
    }

    const clearSignature = () => {
        signatureCanvasRef.current?.clear();
        setValue("usersSignature", null);
    }

    const saveSignature = () => {
        const canvas = signatureCanvasRef.current;
        if (canvas && !canvas.isEmpty()) {
            setValue("usersSignature", canvas.toDataURL());
        }
        setValue("openSignature", false);
    }


    return (
        <aside aria-modal="true" className={`signatureModal ${!formVals.openSignature ? "signatureModal--hidden" : ""}`} role="dialog">
            <div className="signature-block">
                <div className="signature-header">
                    <div className="header">
                        <h3 className="signature-h3">Draw Signature</h3>
                        <p className="p-text">Use your mouse or finger to draw your signature below</p>
                    </div>
                    <button type="button" onClick={cancelSignature}>×</button>
                </div>
                <div className="canvas-area">
                    <div className="canva-div">
                        <SignatureCanvas
                            penColor="blue"
                            canvasProps={{ width: 500, height: 200, className:'canvas' }}
                            ref={signatureCanvasRef}
                        />
                        <div
                            className="canvas-guide-line">
                            <span className="canvas-guide-label">Signature Line ✍</span>
                        </div>
                    </div>
                    <p>Smooth vector ink with pressure emulation.</p>
                </div>
                <div className="signature-footer">
                    <button
                        className="signature-reset"
                        id="clearSignatureBtn" type="button" onClick={clearSignature}>
                        Reset
                    </button>
                    <div className="footer-actions">
                        <button className="cancel-btn"
                            onClick={cancelSignature} type="button">
                            Cancel
                        </button>
                        <button
                            className="save-btn"
                            id="saveSignatureBtn" type="button" onClick={saveSignature}>
                            Done
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    )
}
