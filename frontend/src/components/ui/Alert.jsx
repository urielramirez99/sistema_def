function Alert({
    children,
    variant = "error",
}) {

    const variants = {
        error: "bg-red-100 text-red-700",
        success: "bg-green-100 text-green-700",
        warning: "bg-yellow-100 text-yellow-700",
    };

    return (
        <div
            className={`rounded-lg p-3 ${variants[variant]}`}
        >
            {children}
        </div>
    );
}

export default Alert;