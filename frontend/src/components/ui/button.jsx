import { cn } from "@/lib/utils";

function Button({
    children,
    type = "button",
    variant = "primary",
    loading = false,
    className = "",
    ...props
}) {

    const variants = {
        primary:
            "bg-blue-600 hover:bg-blue-700 text-white",

        secondary:
            "bg-slate-200 hover:bg-slate-300 text-slate-800",

        danger:
            "bg-red-600 hover:bg-red-700 text-white",

        success:
            "bg-green-600 hover:bg-green-700 text-white",
    };

    return (
        <button
            type={type}
            disabled={loading}
            className={cn(
                "w-full rounded-lg px-4 py-3 font-medium transition disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                className
            )}
            {...props}
        >
            {loading ? "Cargando..." : children}
        </button>
    );
}

export default Button;