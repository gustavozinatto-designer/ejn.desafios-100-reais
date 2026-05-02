import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Trophy, ArrowUp, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface RankingProps {
  users: any[];
}

export const RankingCard: React.FC<RankingProps> = ({ users }) => {
  return (
    <Card className="border-none shadow-xl overflow-hidden rounded-3xl">
      <CardHeader className="bg-secondary text-white pb-6 pt-8">
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold flex items-center gap-3">
            <Trophy className="text-primary h-8 w-8" />
            RANKING GLOBAL
          </CardTitle>
          <Badge variant="outline" className="text-primary border-primary animate-pulse">
            AO VIVO
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-gray-100">
          {users.map((user, index) => {
            const isTop3 = index < 3;
            const medals = ['🥇', '🥈', '🥉'];
            
            return (
              <motion.div 
                key={user.userId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center justify-between p-5 transition-colors hover:bg-gray-50 ${isTop3 ? 'bg-secondary/5' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 text-center font-black text-xl italic text-secondary">
                    {isTop3 ? medals[index] : `#${index + 1}`}
                  </div>
                  <Avatar className="h-12 w-12 border-2 border-primary">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                    <AvatarFallback>{user.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-lg text-secondary">{user.name}</p>
                    <div className="flex gap-1">
                       {user.totalBalance >= 200 && <Badge className="bg-primary text-secondary text-[10px] font-bold">TOP EXPLORER</Badge>}
                       {user.totalBalance >= 300 && <Badge className="bg-secondary text-white text-[10px] font-bold"><Zap size={10} className="inline mr-1" /> VISIONÁRIO</Badge>}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-secondary">R$ {user.totalBalance?.toFixed(2)}</p>
                  <p className="text-xs font-bold text-green-600 flex items-center justify-end gap-1">
                    <ArrowUp size={12} strokeWidth={3} /> {(((user.totalBalance - 100) / 100) * 100).toFixed(0)}%
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
