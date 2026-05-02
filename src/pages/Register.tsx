import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Mail, Lock, User, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Create Profile & User doc
      await setDoc(doc(db, 'users', user.uid), {
        id: user.uid,
        name,
        email,
        createdAt: serverTimestamp(),
      });

      await setDoc(doc(db, 'profiles', user.uid), {
        userId: user.uid,
        name,
        totalBalance: 100,
        totalGains: 0,
        lastActive: serverTimestamp(),
        createdAt: serverTimestamp(),
      });

      navigate('/');
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Este email já está sendo usado.');
      } else {
        setError('Erro ao criar conta. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full filter blur-3xl -mr-48 -mt-48"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
           <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary rounded-3xl -rotate-12 mb-6 shadow-2xl">
            <Target className="text-primary w-10 h-10 rotate-12" />
          </div>
          <h1 className="text-4xl font-extrabold text-secondary tracking-tighter mb-2">CRIAR CONTA</h1>
          <p className="text-secondary/60 font-black uppercase text-[10px] tracking-[0.2em]">Inicie com R$ 100 fictícios agora</p>
        </div>

        <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-10">
            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl flex items-center gap-3 text-sm font-bold border border-red-100">
                <AlertCircle size={18} /> {error}
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4 mb-4">
              <div className="space-y-1">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2">Nome Completo</Label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <Input 
                    placeholder="Seu nome" 
                    className="h-14 pl-12 rounded-2xl border-2 focus:border-primary transition-all bg-gray-50 font-semibold"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <Input 
                    type="email"
                    placeholder="email@escola.com" 
                    className="h-14 pl-12 rounded-2xl border-2 focus:border-primary transition-all bg-gray-50 font-semibold"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <Input 
                    type="password"
                    placeholder="Mínimo 6 caracteres" 
                    className="h-14 pl-12 rounded-2xl border-2 focus:border-primary transition-all bg-gray-50 font-semibold"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-14 bg-secondary text-primary font-black uppercase tracking-widest rounded-2xl shadow-xl hover:bg-black transition-all mt-4"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Criar minha Conta'}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm font-bold text-gray-400">
                Já faz parte do desafio? <Link to="/login" className="text-secondary hover:text-primary transition-colors underline underline-offset-4">Acesse agora</Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
