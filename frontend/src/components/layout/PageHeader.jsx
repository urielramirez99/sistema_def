function PageHeader({ title, description }) {
    return (
        <div className="mb-6">
            <h1 className="text-3xl font-bold">
                {title}
            </h1>

            {description && (
                <p className="text-gray-500 mt-2">
                    {description}
                </p>
            )}
        </div>
    );
}

export default PageHeader;