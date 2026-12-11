import { render, screen } from '@testing-library/react';
import EventCard from '../src/components/EventCard';

describe('EventCard', () => {
  it('renders title and upcoming status for future event', () => {
    const future = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    render(
      <EventCard
        title="Evento de prueba"
        description="Descripcion de prueba"
        startsAt={future}
      />
    );
    expect(screen.getByText('Evento de prueba')).toBeInTheDocument();
    expect(screen.getByText('Próximo')).toBeInTheDocument();
  });

  it('renders requirements list', () => {
    const future = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    render(
      <EventCard
        title="Evento req"
        description="Desc"
        startsAt={future}
        requirements={['DCS World', 'Discord']}
      />
    );
    expect(screen.getByText('DCS World')).toBeInTheDocument();
    expect(screen.getByText('Discord')).toBeInTheDocument();
  });
});
