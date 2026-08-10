import LoadingSpinner from "./LoadingSpinner";
import EmptyState from "./EmptyState";
import DataTableRow from "./DataTableRow";

function DataTable({
    columns,
    data,
    loading = false,
    actions = [],
    emptyMessage = "No hay registros para mostrar."
}) {
    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow p-12">
                <LoadingSpinner />
            </div>
        );
    }
    if (!data.length) {
        return (
            <div className="bg-white rounded-2xl shadow">
                <EmptyState
                    title="Sin resultados"
                    description={emptyMessage}
                />
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border bg-white shadow">
            <table className="min-w-full">
                <thead className="bg-slate-50 border-b">
                    <tr>
                        {columns.map(column => (
                            <th
                                key={column.key}
                                className="px-6 py-4 text-left text-sm font-semibold text-slate-600 uppercase tracking-wide"
                            >
                                {column.label}
                            </th>
                        ))}
                        {!!actions.length && (
                            <th className="w-40 text-center text-sm font-semibold text-slate-600 uppercase">
                                Acciones
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {data.map(item => (
                        <DataTableRow
                            key={item._id}
                            item={item}
                            columns={columns}
                            actions={actions}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default DataTable;