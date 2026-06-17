import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLogin } from './api/auth-api';
import type { ApiErrorPayload } from '../../shared/api/api-client';

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    login.mutate(
      { email, password },
      { onSuccess: () => navigate('/dashboard') },
    );
  };

  const errorMessage =
    login.isError && login.error
      ? (login.error as unknown as ApiErrorPayload).message ?? 'Error al iniciar sesión'
      : null;

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
      <h1 className="text-2xl font-semibold text-slate-900 mb-2">MelaminaPro</h1>
      <p className="text-sm text-slate-500 mb-6">Inicia sesión en tu cuenta</p>
      <form className="space-y-4" onSubmit={handleSubmit}>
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
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {errorMessage && (
          <p className="text-sm text-red-600">{errorMessage}</p>
        )}
        <button
          type="submit"
          disabled={login.isPending}
          className="w-full bg-indigo-600 text-white py-2 rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-60"
        >
          {login.isPending ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
      <p className="text-sm text-slate-500 mt-6 text-center">
        ¿No tienes cuenta?{' '}
        <Link to="/register" className="text-indigo-600 hover:underline font-medium">
          Crear cuenta
        </Link>
      </p>
    </div>
  );
}
