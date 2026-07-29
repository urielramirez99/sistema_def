function AgendaHeader({ agenda }) {
    return (
        <div className="flex border-b bg-gray-50">
            <div className="w-24 border-r p-3 font-semibold">
                Hora
            </div>
            {agenda.map((item) => (
                <div
                    key={item.profesional.id}
                    className="flex-1 min-w-56 border-r p-3"
                >
                    <div className="flex items-center gap-2">
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{
                                background: item.profesional.color
                            }}
                        />
                        <span className="font-semibold">
                            {item.profesional.nombre}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );

}

export default AgendaHeader;