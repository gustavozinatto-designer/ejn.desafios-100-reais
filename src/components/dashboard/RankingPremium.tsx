import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Trophy, ArrowUp, Zap, Flame, Rocket, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RankingProps {
  users: any[];
}

export const RankingPremium: React.FC<RankingProps> = ({ users }) => {
  const top3 = users.slice(0, 3);
  const remaining = users.slice(3);

  const getBadge = (balance: number) => {
    if (balance >= 300) return { icon: <Rocket size={12} />, label: "ESTRATÉGICO", color: "bg-secondary text-primary" };
    if (balance >= 200) return { icon: <Flame size={12} />, label: "EM ALTA", color: "bg-accent text-secondary" };
    if (balance >= 150) return { icon: <Zap size={12} />, label: "CRESCENDO", color: "bg-primary text-white" };
    return null;
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12 pb-20">
      {/* Podium Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pt-10">
        {/* Second Place */}
        {top3[1] && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="order-2 md:order-1 bg-white rounded-3xl p-6 shadow-premium border border-gray-100 flex flex-col items-center relative overflow-hidden"
          >
            <div className="absolute top-4 left-4 font-black text-4xl text-gray-100">#2</div>
            <div className="w-20 h-20 rounded-full border-4 border-gray-200 p-1 mb-4">
              <Avatar className="w-full h-full">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${top3[1].name}`} />
                <AvatarFallback>{top3[1].name?.[0]}</AvatarFallback>
              </Avatar>
            </div>
            <h3 className="font-black text-secondary text-lg truncate w-full text-center">{top3[1].name}</h3>
            <p className="text-2xl font-black text-primary">R$ {top3[1].totalBalance?.toFixed(2)}</p>
            <p className="text-xs font-bold text-gray-400 mt-1">🥈 PRATA</p>
          </motion.div>
        )}

        {/* First Place */}
        {top3[0] && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="order-1 md:order-2 bg-white rounded-[2.5rem] p-8 shadow-podium border-4 border-accent/20 flex flex-col items-center relative podium-glow z-10 -mt-8"
          >
            <div className="absolute top-0 right-0 p-4">
              <Trophy className="text-accent w-10 h-10 animate-pulse" />
            </div>
            <div className="absolute top-6 left-6 font-black text-6xl text-accent/10 italic">#1</div>
            <div className="w-32 h-32 rounded-full border-[6px] border-accent p-1 mb-4 shadow-xl">
              <Avatar className="w-full h-full">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${top3[0].name}`} />
                <AvatarFallback>{top3[0].name?.[0]}</AvatarFallback>
              </Avatar>
            </div>
            <h3 className="font-black text-secondary text-2xl truncate w-full text-center">{top3[0].name}</h3>
            <p className="text-4xl font-black text-secondary">R$ {top3[0].totalBalance?.toFixed(2)}</p>
            <Badge className="mt-4 bg-accent text-secondary font-black px-4 py-1.5 rounded-full ring-4 ring-accent/20">
              👑 LÍDER GLOBAL
            </Badge>
          </motion.div>
        )}

        {/* Third Place */}
        {top3[2] && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="order-3 bg-white rounded-3xl p-6 shadow-premium border border-gray-100 flex flex-col items-center relative overflow-hidden"
          >
            <div className="absolute top-4 left-4 font-black text-4xl text-gray-100">#3</div>
            <div className="w-20 h-20 rounded-full border-4 border-orange-200 p-1 mb-4">
              <Avatar className="w-full h-full">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${top3[2].name}`} />
                <AvatarFallback>{top3[2].name?.[0]}</AvatarFallback>
              </Avatar>
            </div>
            <h3 className="font-black text-secondary text-lg truncate w-full text-center">{top3[2].name}</h3>
            <p className="text-2xl font-black text-orange-600">R$ {top3[2].totalBalance?.toFixed(2)}</p>
            <p className="text-xs font-bold text-gray-400 mt-1">🥉 BRONZE</p>
          </motion.div>
        )}
      </div>

      {/* Remaining List */}
      <div className="space-y-3 px-2">
        <AnimatePresence>
          {remaining.map((user, index) => {
            const badge = getBadge(user.totalBalance);
            return (
              <motion.div
                key={user.userId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white hover:bg-gray-50 border border-gray-100 rounded-2xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-8 text-center font-black text-xl italic text-gray-300 group-hover:text-primary transition-colors">
                    {index + 4}
                  </div>
                  <Avatar className="h-12 w-12 border-2 border-gray-50">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                    <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-secondary text-lg leading-tight">{user.name}</h4>
                    {badge && (
                      <div className={`mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-tighter ${badge.color}`}>
                        {badge.icon} {badge.label}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-black text-xl text-secondary">R$ {user.totalBalance?.toFixed(2)}</p>
                  <p className="text-[10px] font-bold text-green-500 uppercase flex items-center justify-end gap-1">
                    <ArrowUp size={10} strokeWidth={3} /> {(((user.totalBalance - 100) / 100) * 100).toFixed(0)}%
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
