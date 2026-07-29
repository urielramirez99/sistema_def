import { createContext, useContext, useState } from "react";

import Toast from "@/components/ui/Toast";

const ToastContext = createContext();

export function ToastProvider({ children }) {
    const [toast, setToast] = useState(null);
    function showToast(message, type = "success") {
        setToast({
            message,
            type,
        });
        setTimeout(() => {
            setToast(null);
        }, 3000);
    }
    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="fixed top-6 right-6 z-50 space-y-3">
                {toast && (
                    <Toast
                        {...toast}
                        onClose={() => setToast(null)}
                    />
                )}
            </div>
        </ToastContext.Provider>

    );

}

export function useToast() {

    return useContext(ToastContext);

}