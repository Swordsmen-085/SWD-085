import React, { useState } from 'react';

interface FormState {
  name: string;
  email: string;
  callsign: string;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced' | '';
  preferredRole: string;
  message: string;
}

interface Errors {
  [key: string]: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MembershipForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    callsign: '',
    experienceLevel: '',
    preferredRole: '',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'El nombre es obligatorio.';
    if (!form.email.trim()) e.email = 'El correo es obligatorio.';
    else if (!EMAIL_RE.test(form.email)) e.email = 'Correo no válido.';
    if (!form.experienceLevel) e.experienceLevel = 'Selecciona un nivel.';
    if (!form.preferredRole.trim()) e.preferredRole = 'Indica un rol preferido.';
    return e;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) {
      setStatus('error');
      setFeedback('Corrige los campos marcados.');
      return;
    }
    setStatus('loading');
    setFeedback('');
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setStatus('success');
      setFeedback('Solicitud enviada. Te contactaremos pronto.');
      setForm({
        name: '',
        email: '',
        callsign: '',
        experienceLevel: '',
        preferredRole: '',
        message: '',
      });
    } catch {
      setStatus('error');
      setFeedback('No se pudo enviar la solicitud. Inténtalo de nuevo.');
    }
  };

  return (
    <form className="swd-form" onSubmit={handleSubmit} noValidate>
      <div className="swd-form__field">
        <label htmlFor="name">Nombre completo *</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} />
        {errors.name && <span className="swd-form__error">{errors.name}</span>}
      </div>
      <div className="swd-form__field">
        <label htmlFor="email">Correo electrónico *</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="swd-form__error">{errors.email}</span>}
      </div>
      <div className="swd-form__field">
        <label htmlFor="callsign">Callsign</label>
        <input id="callsign" name="callsign" value={form.callsign} onChange={handleChange} />
      </div>
      <div className="swd-form__field">
        <label htmlFor="experienceLevel">Nivel de experiencia *</label>
        <select
          id="experienceLevel"
          name="experienceLevel"
          value={form.experienceLevel}
          onChange={handleChange}
        >
          <option value="">Selecciona...</option>
          <option value="beginner">Principiante</option>
          <option value="intermediate">Intermedio</option>
          <option value="advanced">Avanzado</option>
        </select>
        {errors.experienceLevel && (
          <span className="swd-form__error">{errors.experienceLevel}</span>
        )}
      </div>
      <div className="swd-form__field">
        <label htmlFor="preferredRole">Rol preferido *</label>
        <input
          id="preferredRole"
          name="preferredRole"
          value={form.preferredRole}
          onChange={handleChange}
        />
        {errors.preferredRole && (
          <span className="swd-form__error">{errors.preferredRole}</span>
        )}
      </div>
      <div className="swd-form__field">
        <label htmlFor="message">Mensaje</label>
        <textarea id="message" name="message" value={form.message} onChange={handleChange} rows={4} />
      </div>
      <button type="submit" className="swd-btn swd-btn--primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Enviando...' : 'Enviar solicitud'}
      </button>
      {feedback && (
        <p
          className={`swd-form__feedback swd-form__feedback--${status}`}
          role="status"
        >
          {feedback}
        </p>
      )}
    </form>
  );
};

export default MembershipForm;
