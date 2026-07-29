import DataTableRow from "./DataTableRow";

function DataTable({
    columns,
    data,
    actions = [],
}) {
    return (
        <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
            <table className="min-w-full">
                <thead className="bg-gray-100">
                    <tr>
                        {columns.map(column => (
                            <th
                                key={column.key}
                                className="px-4 py-3 text-left font-semibold"
                            >
                                {column.label}
                            </th>
                        ))}
                        {actions?.length > 0 && (
                            <th className="px-4 py-3 text-center">
                                Acciones
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                    <tr>
                        <td
                            colSpan={columns.length + (actions.length ? 1 : 0)}
                            className="text-center py-10 text-gray-500"
                        > No hay registros para mostrar.
                        </td>
                    </tr>
                    ) : (
                    data.map((item) => (
                    <DataTableRow
                        key={item._id}
                        item={item}
                        columns={columns}
                        actions={actions}
                    />
                ))
                )}
            </tbody>
            </table>
        </div>
    );

}

export default DataTable;