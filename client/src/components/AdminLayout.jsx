import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true });
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Medicines', path: '/dashboard/medicines' },
  ];

  return (
    <div className="min-h-screen bg-mint flex">

      {/* Sidebar */}
      <aside className="w-64 bg-teal min-h-screen flex flex-col p-6">
        <div className="mb-10">
          <h1 className="font-display text-2xl text-white font-semibold">
            MediCare
          </h1>
          <p className="font-body text-xs text-white/60 mt-1">Admin Panel</p>
        </div>

        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-body text-sm px-4 py-2.5 rounded-lg transition ${
                location.pathname === item.path
                  ? 'bg-white/15 text-white font-medium'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto font-body text-sm text-white/70 hover:text-white text-left px-4 py-2.5"
        >
          Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}

export default AdminLayout;