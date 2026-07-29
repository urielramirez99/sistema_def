function Input({
    id,
    label,
    error,
    className = "",
    ...props
}) {
    return (
        <div className="space-y-2">
            {label && (
                <label
                    htmlFor={id}
                    className="font-medium"
                >
                    {label}
                </label>
            )}

            <input
                id={id}
                className={`w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none ${className}`}
                {...props}
            />

            {error && (
                <p className="text-sm text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}

export default Input;