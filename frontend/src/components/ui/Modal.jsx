import { useEffect } from "react";
import { X } from "lucide-react";

function Modal({
    open,
    onClose,
    title,
    children,
    size = "md",
}) {

    useEffect(() => {
        function handleEscape(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        if (open) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "auto";
        };
    }, [open, onClose]);

    if (!open) return null;

    const sizes = {
        sm: "max-w-md",
        md: "max-w-lg",
        lg: "max-w-2xl",
        xl: "max-w-4xl",
        full: "max-w-6xl",
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={onClose}
        >

            <div
                onClick={(e) => e.stopPropagation()}
                className={`
                    w-full
                    ${sizes[size]}
                    mx-4
                    rounded-xl
                    bg-white
                    shadow-2xl
                    animate-in
                    fade-in
                    zoom-in-95
                    max-h-[90vh]
                    flex
                    flex-col
                `}
            >

                <div className="flex items-center justify-between border-b px-6 py-4">

                    <h2 className="text-xl font-semibold">
                        {title}
                    </h2>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-gray-100 transition"
                    >
                        <X size={20}/>
                    </button>

                </div>

                <div className="p-6 overflow-y-auto">
                    {children}
                </div>

            </div>

        </div>
    );
}

export default Modal;