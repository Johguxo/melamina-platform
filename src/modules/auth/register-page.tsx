import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegister } from './api/auth-api';
import type { AccountType } from './types';
import type { ApiErrorPayload } from '../../shared/api/api-client';

interface AccountOption {
  value: AccountType;
  title: string;
  description: string;
}

const ACCOUNT_OPTIONS: AccountOption[] = [
  {
    value: 'FREELANCER',
    title: 'Trabajo solo',
    description: 'Soy un profesional independiente sin equipo.',
  },
  {
    value: 'BUSINESS',
    title: 'Tengo un equipo',
    description: 'Mi empresa tiene trabajadores que gestionar.',
  },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const register = useRegister();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [accountType, setAccountType] = useState<AccountType>('FREELANCER');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (password !== confirmPassword) {
      setLocalError('Las contraseñas no coinciden');
      return;
    }
    if (password.length < 8) {
      setLocalError('La contraseña debe tener al menos 8 caracteres');
      return;
    }
    register.mutate(
      { firstName, lastName, email, password, companyName, accountType },
      { onSuccess: () => navigate('/dashboard') },
    );
  };

  const remoteError =
    register.isError && register.error
      ? (register.error as unknown as ApiErrorPayload).message ?? 'Error al crear la cuenta'
      : null;
  const errorMessage = localError ?? remoteError;

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
      <h1 className="text-2xl font-semibold text-slate-900 mb-2">Crear cuenta</h1>
      <p className="text-sm text-slate-500 mb-6">Empieza con MelaminaPro</p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Nombre"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            required
            placeholder="Apellido"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <input
          type="email"
          required
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="password"
          required
          placeholder="Contraseña (mín. 8 caracteres)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="password"
          required
          placeholder="Confirmar contraseña"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="text"
          required
          placeholder="Nombre de la empresa"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">Tipo de cuenta</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ACCOUNT_OPTIONS.map((opt) => {
              const selected = accountType === opt.value;
              return (
                <label
                  key={opt.value}
                  className={`cursor-pointer border rounded-lg p-3 transition-colors ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600'
                      : 'border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="accountType"
                    value={opt.value}
                    checked={selected}
                    onChange={() => setAccountType(opt.value)}
                    className="sr-only"
                  />
                  <span className="block text-sm font-medium text-slate-900">
                    {opt.title}
                  </span>
                  <span className="block text-xs text-slate-500 mt-1">
                    {opt.description}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}

        <button
          type="submit"
          disabled={register.isPending}
          className="w-full bg-indigo-600 text-white py-2 rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
        >
          {register.isPending ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>
      </form>
      <p className="text-sm text-slate-500 mt-6 text-center">
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="text-indigo-600 hover:underline font-medium">
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
