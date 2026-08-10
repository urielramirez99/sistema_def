function LoadingSpinner({
    text = "Cargando...",
    size = "md"
}) {
    const sizes = {
        sm: "h-5 w-5 border-2",
        md: "h-8 w-8 border-[3px]",
        lg: "h-12 w-12 border-4"
    };
    return (
        <div className="flex flex-col items-center justify-center py-10">
            <div
                className={`
                    ${sizes[size]}
                    rounded-full
                    border-blue-600
                    border-t-transparent
                    animate-spin
                `}
            />
            <p className="mt-4 text-sm text-gray-500">
                {text}
            </p>
        </div>
    );
}

export default LoadingSpinner;