function DataTableRow({
    item,
    columns,
    actions,
}) {

    return (

        <tr className="border-b hover:bg-gray-50">

            {columns.map(column => (

                <td
                    key={column.key}
                    className={`px-4 py-3 ${column.className || ""}`}
                >

                    {column.render
                        ? column.render(item)
                        : item[column.key]}

                </td>

            ))}

            {actions?.length > 0 && (

                <td className="px-4 py-3 text-center">

                    <div className="flex justify-center gap-2">

                        {actions.map(action => (

                            <button
                                key={action.label}
                                title={action.label}
                                className="p-2 rounded-md hover:bg-gray-100 transition duration-200"
                                onClick={() => action.onClick(item)}
                            >

                                <action.icon
                                    className={action.className}
                                />

                            </button>

                        ))}

                    </div>

                </td>

            )}

        </tr>

    );

}

export default DataTableRow;