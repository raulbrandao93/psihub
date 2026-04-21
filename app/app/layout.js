import Sidebar from '@/components/Sidebar';
import { NavProvider } from '@/components/NavContext';

export default function AppLayout({ children }) {
  return (
    <NavProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </NavProvider>
  );
}
