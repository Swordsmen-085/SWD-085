import React, { useEffect, useState } from 'react';

export interface EventCardProps {
  title: string;
  description: string;
  startsAt: string;
  endsAt?: string;
  timezone?: string;
  location?: string;
  requirements?: string[];
  organizer?: string;
}

function formatRemaining(ms: number): string {
  if (ms <= 0) return '00:00:00';
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (days > 0) return `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

const EventCard: React.FC<EventCardProps> = ({
  title,
  description,
  startsAt,
  endsAt,
  timezone,
  location,
  requirements,
  organizer,
}) => {
  const start = new Date(startsAt);
  const end = endsAt ? new Date(endsAt) : null;
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const beforeStart = now < start;
  const during = end ? now >= start && now < end : now >= start;
  const status = beforeStart ? 'upcoming' : during ? 'live' : 'past';

  const remaining = beforeStart ? start.getTime() - now.getTime() : 0;

  const startLabel = start.toLocaleString('es-ES', {
    timeZone: timezone,
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <article className="swd-event-card">
      <header className="swd-event-card__header">
        <h3 className="swd-event-card__title">{title}</h3>
        <span className={`swd-event-card__status swd-event-card__status--${status}`}>
          {status === 'upcoming' ? 'Próximo' : status === 'live' ? 'En curso' : 'Finalizado'}
        </span>
      </header>
      <p className="swd-event-card__desc">{description}</p>
      <dl className="swd-event-card__meta">
        <div>
          <dt>Inicio</dt>
          <dd>{startLabel}{timezone ? ` (${timezone})` : ''}</dd>
        </div>
        {location && (
          <div>
            <dt>Lugar</dt>
            <dd>{location}</dd>
          </div>
        )}
        {organizer && (
          <div>
            <dt>Organizador</dt>
            <dd>{organizer}</dd>
          </div>
        )}
      </dl>
      {requirements && requirements.length > 0 && (
        <ul className="swd-event-card__reqs">
          {requirements.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      )}
      {status === 'upcoming' && (
        <div className="swd-event-card__countdown" aria-live="polite">
          <span className="swd-event-card__countdown-label">Comienza en</span>
          <span className="swd-event-card__countdown-value">{formatRemaining(remaining)}</span>
        </div>
      )}
    </article>
  );
};

export default EventCard;
