import React, { useState, useEffect } from 'react';
import { useAuth } from '../lib/auth-context';
import { db } from '../lib/firebase';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { User, Instagram, Info, Target, Save, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProfilePage: React.FC = () => {
  const { user, profile, refreshProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [instagram, setInstagram] = useState('');
  const [bio, setBio] = useState('');
  const [goals, setGoals] = useState('');

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setAge(profile.age?.toString() || '');
      setInstagram(profile.instagram || '');
      setBio(profile.bio || '');
      setGoals(profile.goals || '');
    }
  }, [profile]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, 'profiles', user.uid), {
        name,
        age: parseInt(age) || 0,
        instagram,
        bio,
        goals,
        lastActive: serverTimestamp(),
      });
      await refreshProfile();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">
      <div className="text-center md:text-left mb-8">
        <h1 className="text-4xl font-black text-secondary tracking-tighter italic">MEU PERFIL</h1>
        <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">Customize sua identidade no ranking</p>
      </div>

      <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-10">
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2 flex items-center gap-1">
                  <User size={12} /> Nome
                </Label>
                <Input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-14 rounded-2xl border-2 font-bold bg-gray-50"
                  placeholder="Seu nome"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2 flex items-center gap-1">
                  Idade
                </Label>
                <Input 
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="h-14 rounded-2xl border-2 font-bold bg-gray-50"
                  placeholder="Sua idade"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2 flex items-center gap-1">
                <Instagram size={12} /> Instagram
              </Label>
              <div className="relative">
                 <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">@</span>
                 <Input 
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    className="h-14 pl-10 rounded-2xl border-2 font-bold bg-gray-50"
                    placeholder="usuario"
                  />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2 flex items-center gap-1">
                <Info size={12} /> Bio / Descrição
              </Label>
              <Textarea 
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="rounded-2xl border-2 font-medium bg-gray-50 min-h-[100px]"
                placeholder="Conte um pouco sobre sua jornada..."
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase text-gray-400 tracking-widest pl-2 flex items-center gap-1">
                <Target size={12} /> Metas Pessoais
              </Label>
              <Textarea 
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                className="rounded-2xl border-2 font-medium bg-gray-50 min-h-[100px]"
                placeholder="Onde você quer chegar com esse desafio?"
              />
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-16 bg-primary text-secondary font-black text-lg rounded-2xl shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 text-secondary"
                  >
                    <CheckCircle /> PERFIL ATUALIZADO
                  </motion.div>
                ) : (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <Save />} SALVAR ALTERAÇÕES
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
