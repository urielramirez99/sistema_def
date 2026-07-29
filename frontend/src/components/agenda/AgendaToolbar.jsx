function AgendaToolbar({
    fecha,
    onFechaChange
}) {
    return (
        <div className="flex items-center justify-between bg-white rounded-xl shadow p-4">
            <h1 className="text-2xl font-bold">
                Agenda
            </h1>

            <input
                type="date"
                value={fecha}
                onChange={e =>
                    onFechaChange(
                        e.target.value
                    )
                }
                className="border rounded-lg px-3 py-2"
            />
        </div>
    );
}

export default AgendaToolbar;