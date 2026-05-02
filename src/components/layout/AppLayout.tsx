import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth-context';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  LayoutDashboard, 
  User as UserIcon, 
  LogOut, 
  PlusCircle, 
  Target 
} from 'lucide-react';
import { motion } from 'motion/react';

export const AppLayout: React.FC = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  if (!user) return <Outlet />;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-16 pb-20 md:pb-0">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-secondary text-white z-50 px-4 flex items-center justify-between shadow-lg">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Target className="text-secondary w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">DESAFIO <span className="text-primary italic">100</span></span>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 mr-6">
            <Link to="/" className="hover:text-primary transition-colors flex items-center gap-2 font-medium">
              <LayoutDashboard size={18} /> Painel
            </Link>
            <Link to="/ranking" className="hover:text-primary transition-colors flex items-center gap-2 font-medium">
              <Trophy size={18} /> Ranking
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="hidden sm:block text-right">
               <p className="text-xs font-semibold text-primary uppercase">Ouro Acumulado</p>
               <p className="font-bold text-sm">R$ {profile?.totalBalance?.toFixed(2) || '0.00'}</p>
             </div>
             <Button 
               variant="ghost" 
               size="icon" 
               className="rounded-full hover:bg-white/10"
               onClick={() => navigate('/profile')}
             >
               <UserIcon size={20} />
             </Button>
             <Button 
               variant="ghost" 
               size="icon" 
               className="rounded-full text-red-400 hover:bg-red-500/10"
               onClick={handleLogout}
             >
               <LogOut size={20} />
             </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8">
        <Outlet />
      </main>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 flex items-center justify-around z-50">
        <Link to="/" className="flex flex-col items-center gap-1 text-gray-500 hover:text-secondary">
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-bold uppercase">Painel</span>
        </Link>
        <Link to="/ranking" className="flex flex-col items-center gap-1 text-gray-500 hover:text-secondary">
          <Trophy size={24} />
          <span className="text-[10px] font-bold uppercase">Ranking</span>
        </Link>
        <div className="relative -top-6">
          <Button 
            className="w-14 h-14 rounded-full bg-primary text-secondary shadow-xl hover:scale-110 active:scale-95 transition-transform"
            onClick={() => navigate('/add-gain')}
          >
            <PlusCircle size={32} />
          </Button>
        </div>
        <Link to="/profile" className="flex flex-col items-center gap-1 text-gray-500 hover:text-secondary">
          <UserIcon size={24} />
          <span className="text-[10px] font-bold uppercase">Perfil</span>
        </Link>
      </nav>
    </div>
  );
};
