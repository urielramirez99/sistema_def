import Button from "@/components/ui/Button";

function PageHeader({
    title,
    subtitle,
    actionLabel,
    onAction,
    children,
}) {
    return (
        <div className="flex items-center justify-between mb-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-gray-500 mt-1">
                        {subtitle}
                    </p>
                )}
            </div>
            <div className="flex items-center gap-3">
                {children}
                {actionLabel && (
                    <Button onClick={onAction}>
                        {actionLabel}
                    </Button>
                )}
            </div>
        </div>
    );
}

export default PageHeader;