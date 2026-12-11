import React, { useState } from 'react';

interface FormState {
  name: string;
  email: string;
  callsign: string;
  eventId: string;
  availability: string;
}

interface Errors {
  [key: string]: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EVENTS = [
  { id: '1', label: 'Operación Swordsmen Strike' },
  { id: '2', label: 'Ejercicio Nocturno' },
];

const EventRegistrationForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    callsign: '',
    eventId: '',
    availability: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'El nombre es obligatorio.';
    if (!form.email.trim()) e.email = 'El correo es obligatorio.';
    else if (!EMAIL_RE.test(form.email)) e.email = 'Correo no válido.';
    if (!form.eventId) e.eventId = 'Selecciona un evento.';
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
      setFeedback('Inscripción registrada. Revisa tu correo.');
      setForm({ name: '', email: '', callsign: '', eventId: '', availability: '' });
    } catch {
      setStatus('error');
      setFeedback('No se pudo completar la inscripción. Inténtalo de nuevo.');
    }
  };

  return (
    <form className="swd-form" onSubmit={handleSubmit} noValidate>
      <div className="swd-form__field">
        <label htmlFor="reg-name">Nombre completo *</label>
        <input id="reg-name" name="name" value={form.name} onChange={handleChange} />
        {errors.name && <span className="swd-form__error">{errors.name}</span>}
      </div>
      <div className="swd-form__field">
        <label htmlFor="reg-email">Correo electrónico *</label>
        <input
          id="reg-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <span className="swd-form__error">{errors.email}</span>}
      </div>
      <div className="swd-form__field">
        <label htmlFor="reg-callsign">Callsign</label>
        <input id="reg-callsign" name="callsign" value={form.callsign} onChange={handleChange} />
      </div>
      <div className="swd-form__field">
        <label htmlFor="reg-event">Evento *</label>
        <select id="reg-event" name="eventId" value={form.eventId} onChange={handleChange}>
          <option value="">Selecciona un evento...</option>
          {EVENTS.map((ev) => (
            <option key={ev.id} value={ev.id}>
              {ev.label}
            </option>
          ))}
        </select>
        {errors.eventId && <span className="swd-form__error">{errors.eventId}</span>}
      </div>
      <div className="swd-form__field">
        <label htmlFor="reg-availability">Disponibilidad / notas</label>
        <textarea
          id="reg-availability"
          name="availability"
          value={form.availability}
          onChange={handleChange}
          rows={3}
        />
      </div>
      <button type="submit" className="swd-btn swd-btn--primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Enviando...' : 'Inscribirme'}
      </button>
      {feedback && (
        <p className={`swd-form__feedback swd-form__feedback--${status}`} role="status">
          {feedback}
        </p>
      )}
    </form>
  );
};

export default EventRegistrationForm;
