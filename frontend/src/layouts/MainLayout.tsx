import { Outlet } from 'react-router-dom';
import Sidebar from '../components/common/Sidebar';
import ChatPanel from '../components/chat/ChatPanel';

export default function MainLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="dashboard-content">
        <Outlet />
      </main>
      <ChatPanel />
    </div>
  );
}
