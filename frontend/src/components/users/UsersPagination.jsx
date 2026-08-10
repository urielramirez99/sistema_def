function UsersPagination({
    page,
    totalPages,
    onChange
}) {
    if (totalPages <= 1) return null;
    return (
        <div className="mt-6 flex items-center justify-center gap-2">
            <button
                disabled={page === 1}
                onClick={() => onChange(page - 1)}
                className="rounded-lg border px-4 py-2 disabled:opacity-40"
            >
                Anterior
            </button>
            {Array.from(
                { length: totalPages },
                (_, i) => (
                    <button
                        key={i}
                        onClick={() => onChange(i + 1)}
                        className={`rounded-lg px-4 py-2 ${
                            page === i + 1
                                ? "bg-blue-600 text-white"
                                : "border"
                        }`}
                    >
                        {i + 1}
                    </button>
                )
            )}
            <button
                disabled={page === totalPages}
                onClick={() => onChange(page + 1)}
                className="rounded-lg border px-4 py-2 disabled:opacity-40"
            >
                Siguiente
            </button>
        </div>
    );

}

export default UsersPagination;