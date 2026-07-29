export function formatDate(fecha) {
    if (!fecha) return "";

    const [year, month, day] =
        fecha.split("T")[0].split("-");

    return `${day}/${month}/${year}`;
}