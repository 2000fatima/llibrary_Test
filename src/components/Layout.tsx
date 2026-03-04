import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function Layout() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <Sidebar />
            <main className="flex-1 mr-64">
                {/* mr-64 because sidebar is 64 w and right aligned in RTL */}
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
