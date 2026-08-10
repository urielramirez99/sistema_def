function DataTableRow({
    item,
    columns,
    actions
}) {
    return (
        <tr className="border-b last:border-none hover:bg-slate-50 transition">
            {columns.map(column => (
                <td
                    key={column.key}
                    className="px-6 py-4"
                >
                    {column.render
                        ? column.render(item)
                        : item[column.key]}
                </td>
            ))}
            {!!actions.length && (
                <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                        {actions.map((action, index) => {
                            const Icon = action.icon;
                            return (
                                <button
                                    key={index}
                                    onClick={() => action.onClick(item)}
                                    className={`
                                        rounded-lg p-2 transition
                                        ${
                                            action.danger
                                                ? "hover:bg-red-100 text-red-600"
                                                : "hover:bg-slate-200"
                                        }
                                    `}
                                >
                                    <Icon size={18} />
                                </button>
                            );
                        })}
                    </div>
                </td>
            )}
        </tr>
    );
}

export default DataTableRow;