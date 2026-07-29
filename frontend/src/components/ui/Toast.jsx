import {
    CheckCircle,
    XCircle,
    TriangleAlert,
    Info,
    X,
} from "lucide-react";

function Toast({

    message,

    type = "success",

    onClose,

}) {

    const styles = {

        success: {
            bg: "bg-green-500",
            icon: <CheckCircle size={20} />,
        },

        error: {
            bg: "bg-red-500",
            icon: <XCircle size={20} />,
        },

        warning: {
            bg: "bg-yellow-500",
            icon: <TriangleAlert size={20} />,
        },

        info: {
            bg: "bg-blue-500",
            icon: <Info size={20} />,
        },

    };

    return (

        <div
            className={`
                ${styles[type].bg}
                text-white
                rounded-lg
                shadow-xl
                px-5
                py-4
                flex
                items-center
                justify-between
                gap-5
                min-w-[340px]
                animate-toast
            `}
        >

            <div className="flex items-center gap-3">

                {styles[type].icon}

                <span className="font-medium">

                    {message}

                </span>

            </div>

            <button
                onClick={onClose}
                className=" hover:scale-110 transition duration-200"
            >
                <X size={18} />
            </button>
        </div>

    );

}

export default Toast;