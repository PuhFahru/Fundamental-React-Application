import React from 'react';
import { Link } from 'react-router-dom';
import { useLocaleContext } from '../contexts/LocaleContext';
import { showFormattedDate } from '../utils';

function NoteItem({ id, title, body, createdAt }) {
  const { locale } = useLocaleContext();

  return (
    <article className="note-item">
      <Link to={`/notes/${id}`} className="note-item__link">
        <h3 className="note-item__title">{title}</h3>
        <p className="note-item__createdAt">{showFormattedDate(createdAt, locale)}</p>
        <p className="note-item__body">{body}</p>
      </Link>
    </article>
  );
}

export default NoteItem;
