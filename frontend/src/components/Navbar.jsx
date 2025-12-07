import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Button from './ui/Button';
import Badge from './ui/Badge';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'ADMIN': return <Badge variant="primary">Admin</Badge>;
      case 'STORE_OWNER': return <Badge variant="warning">Store Owner</Badge>;
      default: return <Badge variant="gray">User</Badge>;
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all">
                R
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                Rating App
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-6">
            {user ? (
              <>
                <div className="hidden md:flex items-center gap-3 text-right">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-semibold text-gray-900">{user.name}</span>
                    <span className="text-xs text-gray-500">{user.email}</span>
                  </div>
                  {getRoleBadge(user.role)}
                </div>
                <Button 
                  variant="secondary" 
                  onClick={handleLogout}
                  className="!py-1.5 !px-3 text-sm"
                >
                  Logout
                </Button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link to="/login">
                  <Button variant="secondary" className="!py-1.5 !px-4">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary" className="!py-1.5 !px-4">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
