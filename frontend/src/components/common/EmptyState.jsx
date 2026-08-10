function EmptyState({
    title = "Sin resultados",
    description = "No hay registros para mostrar."
}) {
    return (
        <div className="flex flex-col items-center justify-center py-16">

            <div className="mb-4 text-5xl">
                📄
            </div>

            <h3 className="text-lg font-semibold text-gray-700">
                {title}
            </h3>

            <p className="mt-2 text-center text-gray-500">
                {description}
            </p>

        </div>
    );
}

export default EmptyState;