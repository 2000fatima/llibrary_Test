export function MyBooks() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">كتبي المستعارة</h1>
                <p className="text-gray-500 mt-1">إدارة الكتب التي قمت باستعارتها</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm text-center text-gray-500">
                ليس لديك أي كتب مستعارة حالياً.
            </div>
        </div>
    );
}
