import { ClayCard } from "@/components/UI/ClayCard";
import { useState } from "react";
import { SendHorizontal, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/UI/Button";
import TextArea from "@/components/UI/TextArea";
import FileInput from "@/components/UI/FileInput";
import type { SubmitEvent } from "react";
import { useRef } from "react";
import { Forminit } from "forminit";
import { useI18n } from "@/hooks/useI18n";

const Message = () => {
    const { t } = useI18n()
    const forminit = new Forminit();
    const FORM_ID = 'YOUR_FORMINIT_ID'; // Replace with your Forminit form ID

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');
        setErrorMessage('');
        
        const form = e.currentTarget;
        const formData = new FormData(form);

        //fichier sélectionné via FileInput (si présent)
        if (selectedFile) {
            formData.append('fi-file-image', selectedFile)
        }

        //validation minimale côté client
        const message = formData.get('fi-text-message') as string
        if (!message || message.trim().length < 3) {
            setErrorMessage(t('message.errorMinLength'));
            setIsSubmitting(false);
            setSubmitStatus('error');

            return;
        }

        try {
            const { data, error } = await forminit.submit(FORM_ID, formData);

            if (error) {
                console.error('Forminit error:', error)

                let userMessage = error.message || t('message.errorGeneric');

                switch (error.error) {
                    case 'FI_SCHEMA_FORMAT_EMAIL':
                        userMessage = t('message.errorEmail');
                        break;
                    case 'TOO_MANY_REQUESTS':
                        userMessage = t('message.errorRateLimit');
                        break;
                    case 'EMPTY_SUBMISSION':
                        userMessage = t('message.errorEmpty');
                        break;
                }

                setErrorMessage(userMessage);
                setSubmitStatus('error');
                return;
            }
            
            console.log('Submission successful:', data);
            setSubmitStatus('success');
            form.reset();
            setSelectedFile(null);

            setTimeout(() => setSubmitStatus('idle'), 5000)            
        } catch (err) {
            console.error('Unexpected error:', err);
            setErrorMessage(t('message.errorGeneric'));
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (  
        <>
            <h3 className="text-2xl font-bold text-center font-[Poppins] mt-9 md:mt-3 mb-9 md:mb-0 underline decoration-[0.1875rem] underline-offset-4 text-balance">
                {t("message.title")}
            </h3>
            
            <ClayCard className="m-4 mb-28 md:mb-28 lg:mb-28">
                <form onSubmit={handleSubmit} ref={formRef} encType="multipart/form-data" className="space-y-3 md:mb-8 lg:mb-8 mb-4">
                    {/* HONEYPOT ANTI-SPAM */}
                    <input 
                        type="hidden" 
                        name="_gotcha" 
                        style={{ display: 'none !important' }} 
                    />

                    <label htmlFor="message" className="flex flex-row gap-2 mb-5">{t("message.yourMessage")}</label>

                    <TextArea 
                        id="message" name="fi-text-message"
                        disabled={isSubmitting}
                        placeholder={t("message.messagePlaceholder")} 
                        className={`text-sm placeholder:text-sm ${submitStatus === 'error' ? 'border-red-300' : ''}`}
                        required
                    />

                    <br /> <br />
                
                    <label htmlFor="image">{t("message.addImage")}</label>
                    <FileInput 
                        name="fi-file-image" 
                        maxSizeMB={5} 
                        onFileSelect={(file) => {
                            if (file) console.log('Selected:', file.name)
                            setSelectedFile(file);
                        }}
                    />

                    {submitStatus === 'success' && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-green-50 border border-green-200 text-green-700 font-nunito text-sm">
                            <CheckCircle className="w-5 h-5 flex-shrink-0" />
                            <span>{t("message.sentSuccess")}</span>
                        </div>
                    )}

                    {submitStatus === 'error' && errorMessage && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 font-nunito text-sm">
                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    <br />

                    <Button 
                        type="submit" 
                        variant="white" 
                        color="#fbf3f3e0"
                        disabled={isSubmitting} 
                        className="w-full flex items-center justify-center gap-2 py-3" //p-3 mb-6 flex flex-row 
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-6 h-6 animate-spin" />
                                {t("message.sending")}
                            </>
                        ) : (
                            <> 
                                <span className="font-semibold">{t("message.send")}</span>
                                {/* <span className="transform translate-y-[-0.1em]">|</span>  */}
                                <SendHorizontal className="w-5 h-5 gap-2" />
                            </>
                        )}
                    </Button>
                </form>
            </ClayCard>
        </>
    );
}

export default Message;