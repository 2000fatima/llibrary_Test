import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Bookmark } from 'lucide-react';

export function Sidebar() {
    const menuItems = [
        { title: 'الرئيسية', path: '/', icon: <Home className="w-5 h-5" /> },
        { title: 'كتالوج الكتب', path: '/catalog', icon: <BookOpen className="w-5 h-5" /> },
        { title: 'كتبي المستعارة', path: '/my-books', icon: <Bookmark className="w-5 h-5" /> },
    ];

    return (
        <aside className="w-64 bg-white border-l border-gray-200 h-screen fixed top-0 right-0 flex flex-col">
            <div className="h-16 flex items-center justify-center border-b border-gray-200">
                <h1 className="text-xl font-bold text-primary-600 flex items-center gap-2">
                    <BookOpen className="w-6 h-6" />
                    مكتبتي
                </h1>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${isActive
                                ? 'bg-primary-50 text-primary-600 font-semibold'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`
                        }
                    >
                        {item.icon}
                        <span>{item.title}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}
