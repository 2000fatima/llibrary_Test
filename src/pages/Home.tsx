import { BookOpen, Users, BookMarked } from 'lucide-react';

export function Home() {
    const stats = [
        { title: 'إجمالي الكتب', value: '1,234', icon: <BookOpen className="w-8 h-8 text-blue-500" />, bg: 'bg-blue-50' },
        { title: 'الكتب المستعارة', value: '56', icon: <BookMarked className="w-8 h-8 text-primary-500" />, bg: 'bg-primary-50' },
        { title: 'الأعضاء النشطين', value: '892', icon: <Users className="w-8 h-8 text-purple-500" />, bg: 'bg-purple-50' },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">نظرة عامة</h1>
                <p className="text-gray-500 mt-1">مرحباً بك في لوحة تحكم المكتبة</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                        <div className={`p-4 rounded-lg ${stat.bg}`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{stat.title}</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
