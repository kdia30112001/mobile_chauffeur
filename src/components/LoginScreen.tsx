import { useState } from 'react';
import { Bus, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="h-full flex flex-col bg-white px-6 pt-16 pb-8">
      {/* Logo */}
      <div className="text-center mb-8">
        <div className="bg-[#007BFF] rounded-full p-6 inline-block mb-4">
          <Bus className="w-12 h-12 text-white" strokeWidth={2} />
        </div>
        <h2 className="text-gray-900 mb-1">Bienvenue</h2>
        <p className="text-gray-600">Connectez-vous à votre compte</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        <div className="space-y-4 mb-4">
          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="email"
              placeholder="Adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-11 h-14 rounded-xl border-gray-200"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-11 pr-11 h-14 rounded-xl border-gray-200"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button type="button" className="text-[#007BFF]">
              Mot de passe oublié ?
            </button>
          </div>
        </div>

        {/* Login Button */}
        <Button
          type="submit"
          className="w-full h-14 bg-[#007BFF] hover:bg-[#0056b3] text-white rounded-xl mb-4"
        >
          Se connecter
        </Button>

        {/* Create Account */}
        <Button
          type="button"
          variant="outline"
          className="w-full h-14 rounded-xl border-2 border-gray-200 text-gray-700 hover:bg-gray-50"
        >
          Créer un compte
        </Button>
      </form>
    </div>
  );
}
