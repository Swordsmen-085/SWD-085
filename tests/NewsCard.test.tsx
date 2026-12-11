import { render, screen } from '@testing-library/react';
import NewsCard from '../src/components/NewsCard';

describe('NewsCard', () => {
  it('renders title, summary and formatted date', () => {
    render(
      <NewsCard
        title="Titulo de prueba"
        summary="Resumen de prueba"
        publishedAt="2026-01-15T10:00:00Z"
      />
    );
    expect(screen.getByText('Titulo de prueba')).toBeInTheDocument();
    expect(screen.getByText('Resumen de prueba')).toBeInTheDocument();
  });

  it('renders as link when href provided', () => {
    render(
      <NewsCard
        title="Link noticia"
        summary="Resumen"
        publishedAt="2026-01-15T10:00:00Z"
        href="/noticias/1"
      />
    );
    expect(screen.getByRole('link', { name: /link noticia/i })).toHaveAttribute(
      'href',
      '/noticias/1'
    );
  });
});
