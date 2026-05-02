import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Github, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if profile exists
      const profileDoc = await getDoc(doc(db, 'profiles', user.uid));
      if (!profileDoc.exists()) {
        await setDoc(doc(db, 'profiles', user.uid), {
          userId: user.uid,
          name: user.displayName || 'Novato',
          totalBalance: 100,
          totalGains: 0,
          lastActive: serverTimestamp(),
          createdAt: serverTimestamp(),
        });
      }
      navigate('/');
    } catch (err: any) {
      setError('Falha ao entrar com Google. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err: any) {
      setError('Credenciais inválidas. Verifique seu email e senha.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center p-4 overflow-hidden relative">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full filter blur-3xl -ml-48 -mb-48"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-3xl rotate-12 mb-6 shadow-2xl">
            <Target className="text-secondary w-10 h-10 -rotate-12" />
          </div>
          <h1 className="text-4xl font-extrabold text-white tracking-tighter mb-2">ENTRAR NO DESAFIO</h1>
          <p className="text-primary/80 font-bold uppercase text-[10px] tracking-[0.2em]">Escola Jovens de Negócios</p>
        </div>

        <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-10">
            {error && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl flex items-center gap-3 text-sm font-bold border border-red-100">
                <AlertCircle size={18} /> {error}
              </div>
            )}

            <form onSubmit={handleEmailLogin} className="space-y-5 mb-8">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <Input 
                    placeholder="voce@exemplo.com" 
                    className="h-14 pl-12 rounded-2xl border-2 focus:border-primary transition-all bg-gray-50 font-semibold"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <Input 
                    type="password"
                    placeholder="••••••••" 
                    className="h-14 pl-12 rounded-2xl border-2 focus:border-primary transition-all bg-gray-50 font-semibold"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-14 bg-secondary text-primary font-black uppercase tracking-widest rounded-2xl shadow-xl hover:bg-black transition-all"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Entrar na Conta'}
              </Button>
            </form>

            <div className="relative mb-8">
               <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
               <div className="relative flex justify-center text-xs uppercase font-black"><span className="bg-white px-4 text-gray-300">Ou use</span></div>
            </div>

            <Button 
              variant="outline" 
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full h-14 rounded-2xl border-2 border-gray-100 font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
            >
               <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
               Entrar com Google
            </Button>

            <div className="mt-8 text-center">
              <p className="text-sm font-bold text-gray-400">
                Ainda não está competindo? <Link to="/register" className="text-secondary hover:text-primary transition-colors underline underline-offset-4">Comece aqui</Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
