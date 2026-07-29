import { Card } from "@/components/ui";

function StatCard({
    title,
    value,
    icon,
    color = "text-blue-600",
}) {
    return (
        <Card className="p-6">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-gray-500">
                        {title}
                    </p>

                    <h2 className="mt-2 text-3xl font-bold">
                        {value}
                    </h2>

                </div>

                <div className={`text-4xl ${color}`}>
                    {icon}
                </div>

            </div>

        </Card>
    );
}

export default StatCard;