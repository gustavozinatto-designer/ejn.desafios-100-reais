import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, limit, onSnapshot, where, Timestamp } from 'firebase/firestore';
import { RankingPremium } from '@/components/dashboard/RankingPremium';
import { GainForm } from '@/components/dashboard/GainForm';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Clock, 
  Zap, 
  History,
  Activity,
  ChevronRight,
  Trophy,
  Target,
  ArrowUpRight,
  ShieldCheck,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Countdown from 'react-countdown';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const Home: React.FC = () => {
  const { profile, user } = useAuth();
  const [ranking, setRanking] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [recentGrowth, setRecentGrowth] = useState(0);

  // 1. Listen to Ranking
  useEffect(() => {
    const q = query(collection(db, 'profiles'), orderBy('totalBalance', 'desc'), limit(10));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data() }));
      setRanking(data);
    });
    return () => unsubscribe();
  }, []);

  // 2. Listen to Feed (Recent Transactions)
  useEffect(() => {
    const q = query(collection(db, 'transactions'), orderBy('createdAt', 'desc'), limit(5));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ ...doc.data() }));
      setTransactions(data);
    });
    return () => unsubscribe();
  }, []);

  // 3. Simple Mock for Recent Growth logic
  useEffect(() => {
     if (profile) {
       // Logic: totalGains in last 24h
       setRecentGrowth(profile.totalGains > 0 ? profile.totalGains : 0);
     }
  }, [profile]);

  const targetDate = new Date('2026-12-13T23:59:59');

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* 1. Top Section - User Overview & Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* User Card - Focus on Progress */}
        <Card className="lg:col-span-3 bg-white border-none rounded-[2.5rem] shadow-premium overflow-hidden group">
          <CardContent className="p-10 flex flex-col md:flex-row items-center gap-10">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-[6px] border-primary/10 p-1 relative">
                 <Avatar className="w-full h-full">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.name}`} />
                    <AvatarFallback>{profile?.name?.[0]}</AvatarFallback>
                 </Avatar>
                 <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-full shadow-lg">
                    <ShieldCheck size={20} />
                 </div>
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-secondary font-black text-3xl mb-2 flex items-center justify-center md:justify-start gap-2">
                Olá, {profile?.name?.split(' ')[0]}! <motion.span animate={{ rotate: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 2 }}>👋</motion.span>
              </h2>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6">
                <div className="flex items-center gap-1 text-primary font-bold text-sm bg-primary/5 px-3 py-1 rounded-full">
                   <TrendingUp size={16} /> +{(((profile?.totalBalance || 100) - 100) / 100 * 100).toFixed(1)}% CRESCIMENTO
                </div>
                <div className="flex items-center gap-1 text-accent font-bold text-sm bg-accent/5 px-3 py-1 rounded-full">
                   <Star size={16} fill="currentColor" /> NIVEL {profile?.totalBalance >= 300 ? 'GOLD' : profile?.totalBalance >= 200 ? 'SILVER' : 'EXPLORER'}
                </div>
              </div>
              
              {/* Progress Bar Sensation */}
              <div className="space-y-2">
                 <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Meta de Crescimento</span>
                    <span className="text-sm font-black text-secondary">R$ {profile?.totalBalance?.toFixed(2)} / R$ 500.00</span>
                 </div>
                 <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((profile?.totalBalance / 500) * 100, 100)}%` }}
                      className="h-full bg-linear-to-r from-primary to-secondary rounded-full"
                    />
                 </div>
              </div>
            </div>

            <div className="text-center md:text-right p-6 bg-gray-50 rounded-3xl min-w-[180px]">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Saldo Atual</p>
               <p className="text-4xl font-black text-secondary italic">R$ {profile?.totalBalance?.toFixed(2)}</p>
            </div>
          </CardContent>
        </Card>

        {/* Mini Stats / Countdown */}
        <Card className="bg-secondary text-white border-none rounded-[2.5rem] shadow-premium flex flex-col justify-center items-center p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <Clock className="w-8 h-8 mb-4 text-primary" />
            <h3 className="font-bold text-[10px] uppercase tracking-[0.3em] mb-4 text-primary/80">ENCERRAMENTO</h3>
            <div className="text-2xl font-black tabular-nums tracking-tighter">
              <Countdown 
                date={targetDate} 
                renderer={({ days, hours, minutes, seconds }) => (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className="text-2xl leading-none">{days}</span>
                      <span className="text-[8px] uppercase font-bold text-gray-400">Dias</span>
                    </div>
                    <span className="text-gray-600">:</span>
                    <div className="flex flex-col items-center">
                      <span className="text-2xl leading-none">{hours}</span>
                      <span className="text-[8px] uppercase font-bold text-gray-400">Horas</span>
                    </div>
                    <span className="text-gray-600">:</span>
                    <div className="flex flex-col items-center">
                      <span className="text-2xl leading-none">{minutes}</span>
                      <span className="text-[8px] uppercase font-bold text-gray-400">Min</span>
                    </div>
                  </div>
                )}
              />
            </div>
        </Card>
      </div>

      {/* 2. MAIN AREA - Ranking dominates the center */}
      <div className="flex flex-col items-center space-y-6">
        <div className="text-center">
           <Badge variant="outline" className="border-primary/20 text-primary uppercase font-black tracking-widest text-[10px] mb-4 py-1 px-4 rounded-full">
             Ranking em tempo real
           </Badge>
           <h1 className="text-5xl font-black text-secondary tracking-tighter italic">LÍDERES DO DESAFIO</h1>
           <p className="text-gray-400 font-bold mt-2 uppercase text-xs tracking-widest">Os melhores jovens de negócios da temporada</p>
        </div>
        
        <RankingPremium users={ranking} />
      </div>

      {/* 3. Action Area - Secondary but sleek */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-8">
           <div className="flex items-center justify-between pl-4">
              <h3 className="font-black text-secondary flex items-center gap-3 text-2xl tracking-tighter">
                <Activity className="text-primary" /> FEED DE EVOLUÇÃO
              </h3>
           </div>
           <div className="grid gap-4">
              <AnimatePresence>
                {transactions.map((t, i) => (
                  <motion.div 
                    key={t.id || i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white p-6 rounded-3xl premium-border shadow-sm flex items-center justify-between group hover:shadow-md transition-all active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                        <ArrowUpRight size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-secondary">
                          <span className="text-primary font-black">{t.userName}</span> injetou <span className="italic font-black text-lg">R$ {t.amount?.toFixed(2)}</span>
                        </p>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                           {t.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right hidden sm:block">
                       <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest">
                         {t.createdAt ? formatDistanceToNow((t.createdAt as Timestamp).toDate(), { addSuffix: true, locale: ptBR }) : 'agora'}
                       </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
           </div>
        </div>

        <div>
           <GainForm onSuccess={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        </div>
      </div>
    </div>
  );
};
