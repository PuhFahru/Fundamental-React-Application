import React from 'react';
import { Link } from 'react-router-dom';
import { useLocaleContext } from '../contexts/LocaleContext';

function NotFoundPage() {
  const { text } = useLocaleContext();

  return (
    <section className="not-found-page">
      <h2>{text.notFoundTitle}</h2>
      <p>{text.notFoundDescription}</p>
      <Link to="/" className="inline-link">{text.goHome}</Link>
    </section>
  );
}

export default NotFoundPage;
