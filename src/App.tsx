import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  Zap, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Info,
  ChevronRight
} from 'lucide-react';
import { calculateScore, estimateCrackingTime, passwordTips, PasswordScore } from './utils/passwordUtils';

export default function App() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [scoreData, setScoreData] = useState<PasswordScore>(calculateScore(''));
  const [crackingTime, setCrackingTime] = useState('Instante');

  useEffect(() => {
    setScoreData(calculateScore(password));
    setCrackingTime(estimateCrackingTime(password));
  }, [password]);

  const getStrengthLabel = () => {
    if (!password) return { text: 'Esperando...', color: 'text-slate-400', icon: Lock };
    if (scoreData.score <= 1) return { text: 'Muito Fraca!', color: 'text-red-400', icon: ShieldAlert };
    if (scoreData.score === 2) return { text: 'Pode Melhorar', color: 'text-yellow-400', icon: Shield };
    if (scoreData.score === 3) return { text: 'Boa!', color: 'text-blue-400', icon: ShieldCheck };
    return { text: 'Super Segura!', color: 'text-emerald-400', icon: ShieldCheck };
  };

  const strength = getStrengthLabel();
  const StrengthIcon = strength.icon;

  // Calculate background color based on score (0 to 4)
  // 0: Red (0), 4: Green (140)
  const hue = password ? (scoreData.score / 4) * 140 : 220; // Default blue-ish if empty
  const saturation = password ? 75 : 40;
  const lightness = password ? 35 : 20;

  return (
    <motion.div 
      animate={{ 
        backgroundColor: `hsl(${hue}, ${saturation}%, ${lightness}%)` 
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="min-h-screen text-white p-4 md:p-8 selection:bg-cyber-accent/30"
    >
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="text-center space-y-2">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block p-3 bg-cyber-accent/10 rounded-2xl mb-4"
          >
            <ShieldCheck className="w-12 h-12 text-cyber-accent" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-cyber-accent to-cyber-secondary bg-clip-text text-transparent">
            Guardião de Senhas
          </h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            Descubra se sua senha é forte o suficiente para vencer os hackers!
          </p>
        </header>

        {/* Main Card */}
        <motion.main 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-cyber-card border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/50"
        >
          <div className="space-y-6">
            {/* Input Section */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 uppercase tracking-wider ml-1">
                Sua Senha Secreta
              </label>
              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite aqui..."
                  className="w-full bg-black/20 border-2 border-white/10 rounded-2xl px-6 py-4 text-xl focus:outline-none focus:border-cyber-accent/50 transition-all placeholder:text-slate-600"
                />
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-500 hover:text-cyber-accent transition-colors"
                >
                  {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
              </div>
            </div>

            {/* Strength Meter */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div className="flex items-center gap-2">
                  <StrengthIcon className={strength.color} size={20} />
                  <span className={`font-bold text-lg ${strength.color}`}>
                    {strength.text}
                  </span>
                </div>
                <span className="text-xs text-slate-500 font-mono">
                  NÍVEL {scoreData.score + 1}/5
                </span>
              </div>
              
              <div className="h-3 w-full bg-black/30 rounded-full overflow-hidden flex gap-1 p-0.5">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className={`h-full flex-1 rounded-full transition-colors duration-500 ${
                      password 
                        ? i <= scoreData.score 
                          ? strength.color.replace('text', 'bg') 
                          : 'bg-white/5'
                        : 'bg-white/5'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatBadge active={scoreData.hasUpper && scoreData.hasLower} label="A-a" />
              <StatBadge active={scoreData.hasNumber} label="0-9" />
              <StatBadge active={scoreData.hasSpecial} label="!@#" />
              <StatBadge active={scoreData.length >= 12} label="12+" />
            </div>

            {/* Hacker Time */}
            <div className="bg-black/20 rounded-2xl p-6 border border-white/5 flex items-center gap-5">
              <div className="p-4 bg-red-500/10 rounded-xl">
                <Zap className="text-red-400" size={32} />
              </div>
              <div>
                <p className="text-slate-400 text-sm uppercase tracking-widest font-medium">
                  Tempo para um Hacker descobrir:
                </p>
                <p className="text-2xl md:text-3xl font-bold text-white mt-1">
                  {crackingTime}
                </p>
              </div>
            </div>
          </div>
        </motion.main>

        {/* Recommendations */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Info className="text-cyber-secondary" size={20} />
            <h2 className="text-xl font-bold">Dicas do Guardião</h2>
          </div>
          <div className="grid gap-3">
            {passwordTips.map((tip, i) => (
              <motion.div
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl p-4 flex items-start gap-4 transition-colors group"
              >
                <div className="mt-1">
                  <ChevronRight className="text-cyber-accent group-hover:translate-x-1 transition-transform" size={18} />
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {tip}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-8 text-slate-500 text-sm">
          <p>Feito com ❤️ para pequenos heróis da internet.</p>
        </footer>
      </div>
    </motion.div>
  );
}

function StatBadge({ active, label }: { active: boolean; label: string }) {
  return (
    <div className={`
      flex items-center justify-center gap-2 py-3 px-4 rounded-xl border transition-all
      ${active 
        ? 'bg-cyber-accent/10 border-cyber-accent/30 text-cyber-accent' 
        : 'bg-white/5 border-white/5 text-slate-500'
      }
    `}>
      {active ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
      <span className="font-bold text-sm">{label}</span>
    </div>
  );
}
