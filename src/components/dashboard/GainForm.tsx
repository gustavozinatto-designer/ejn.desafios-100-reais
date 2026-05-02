import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/lib/auth-context';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from 'firebase/firestore';
import { 
  PlusCircle, 
  Tag, 
  Coins, 
  FileText,
  Loader2,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const GainForm: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [method, setMethod] = useState<'venda' | 'troca' | 'serviço' | 'outros'>('venda');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !amount || !description) return;

    setLoading(true);
    try {
      const val = parseFloat(amount.replace(',', '.'));
      
      // 1. Add Transaction
      const transPath = 'transactions';
      await addDoc(collection(db, transPath), {
        userId: user.uid,
        userName: profile?.name || user.displayName || 'Usuário',
        amount: val,
        description,
        method,
        createdAt: serverTimestamp(),
      });

      // 2. Update Profile
      const profilePath = `profiles/${user.uid}`;
      await updateDoc(doc(db, 'profiles', user.uid), {
        totalBalance: increment(val),
        totalGains: increment(val),
        lastActive: serverTimestamp(),
      });

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setAmount('');
        setDescription('');
        if (onSuccess) onSuccess();
      }, 2000);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'transactions/profiles');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-none shadow-premium rounded-[2.5rem] overflow-hidden bg-white">
      <CardHeader className="bg-secondary text-primary p-10 pb-6">
        <CardTitle className="text-3xl font-black italic flex items-center gap-4">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-secondary shadow-lg">
            <PlusCircle size={24} />
          </div>
          REGISTRAR GANHO
        </CardTitle>
        <p className="font-bold text-primary/60 uppercase text-[10px] tracking-[0.3em] mt-2">Aporte de Crescimento Semanal</p>
      </CardHeader>
      <CardContent className="p-10">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6"
              >
                <CheckCircle2 className="text-primary w-16 h-16" />
              </motion.div>
              <h3 className="text-3xl font-black text-secondary mb-2 italic">VALOR COMPUTADO</h3>
              <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Sua posição no ranking será atualizada.</p>
            </motion.div>
          ) : (
            <motion.form 
              key="form"
              onSubmit={handleSubmit} 
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="space-y-2">
                <Label htmlFor="amount" className="font-black text-secondary/40 text-[10px] uppercase tracking-widest pl-2">
                   VALOR DO APORTE (R$)
                </Label>
                <div className="relative">
                  <Coins className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                  <Input 
                    id="amount"
                    type="number" 
                    step="0.01"
                    placeholder="0.00" 
                    className="h-16 pl-12 text-2xl font-black rounded-2xl border-2 border-gray-50 focus:border-primary transition-all bg-gray-50/50"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="font-black text-secondary/40 text-[10px] uppercase tracking-widest pl-2">
                  DESCRIÇÃO DA ATIVIDADE
                </Label>
                <div className="relative">
                   <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                   <Input 
                      id="description"
                      placeholder="Ex: Venda de cursos" 
                      className="h-16 pl-12 font-bold rounded-2xl border-2 border-gray-50 focus:border-primary transition-all bg-gray-50/50"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="font-black text-secondary/40 text-[10px] uppercase tracking-widest pl-2">
                   FONTE DE RENDA
                </Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {['venda', 'troca', 'serviço', 'outros'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethod(m as any)}
                      className={`h-12 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all ${
                        method === m 
                        ? 'bg-primary text-white scale-105 shadow-lg relative z-10' 
                        : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-20 bg-secondary hover:bg-black text-primary font-black text-xl rounded-2xl mt-4 shadow-xl hover:shadow-primary/10 active:scale-95 transition-all flex items-center justify-center gap-4 group"
              >
                {loading ? <Loader2 className="animate-spin" /> : (
                  <>
                    COMPUTAR GANHO
                    <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
};
