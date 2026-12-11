import React, { useState } from 'react';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');
    try {
      // Backend auth endpoint pending; placeholder.
      await new Promise((resolve) => setTimeout(resolve, 600));
      if (!email || !password) {
        throw new Error('Credenciales inválidas');
      }
      setStatus('success');
      setMessage('Acceso concedido (demo).');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Error de autenticación');
    }
  };

  return (
    <form className="swd-login-form" onSubmit={handleSubmit} noValidate>
      <div className="swd-login-form__field">
        <label htmlFor="email">Correo electrónico</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="username"
        />
      </div>
      <div className="swd-login-form__field">
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
      </div>
      <button
        type="submit"
        className="swd-btn swd-btn--primary"
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Ingresando...' : 'Ingresar'}
      </button>
      {message && (
        <p
          className={`swd-login-form__message swd-login-form__message--${status}`}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
};

export default LoginForm;
