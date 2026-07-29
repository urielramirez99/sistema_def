function AgendaHourColumn({ horarios }) {

    return (
        <div className="w-24 border-r">
            {horarios.map((hora) => (
                <div
                    key={hora}
                    className="h-20 border-b px-3 pt-2 text-sm text-gray-500"
                >
                    {hora}
                </div>
            ))}
        </div>
    );
}

export default AgendaHourColumn;