import React from 'react';

export interface NewsCardProps {
  title: string;
  summary: string;
  publishedAt: string;
  href?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ title, summary, publishedAt, href }) => {
  const date = new Date(publishedAt);
  const formatted = isNaN(date.getTime())
    ? publishedAt
    : date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <article className="swd-news-card">
      <time className="swd-news-card__date" dateTime={publishedAt}>
        {formatted}
      </time>
      <h3 className="swd-news-card__title">
        {href ? <a href={href}>{title}</a> : title}
      </h3>
      <p className="swd-news-card__summary">{summary}</p>
    </article>
  );
};

export default NewsCard;
