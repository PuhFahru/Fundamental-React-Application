import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import LoadingIndicator from '../components/LoadingIndicator';
import { useLocaleContext } from '../contexts/LocaleContext';
import { showFormattedDate } from '../utils';
import {
  archiveNote,
  deleteNote,
  getNote,
  unarchiveNote,
} from '../utils/network-data';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { locale, text } = useLocaleContext();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchNote() {
      setLoading(true);
      const { error, data } = await getNote(id);

      if (!error) {
        setNote(data);
      } else {
        setNote(null);
      }

      setLoading(false);
    }

    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    setSubmitting(true);
    const { error } = await deleteNote(id);

    if (!error) {
      navigate('/');
      return;
    }

    setSubmitting(false);
  };

  const handleArchiveToggle = async () => {
    setSubmitting(true);

    const action = note.archived ? unarchiveNote : archiveNote;
    const { error } = await action(id);

    if (!error) {
      navigate(note.archived ? '/' : '/notes/archived');
      return;
    }

    setSubmitting(false);
  };

  if (loading) {
    return <LoadingIndicator message={text.loadingDetail} />;
  }

  if (!note) {
    return (
      <section className="detail-page not-found-state">
        <h2 className="detail-page__title">{text.noteNotFoundTitle}</h2>
        <p className="detail-page__body">{text.noteNotFoundDescription}</p>
        <Link to="/" className="inline-link">{text.backToHome}</Link>
      </section>
    );
  }

  return (
    <section className="detail-page">
      <h2 className="detail-page__title">{note.title}</h2>
      <p className="detail-page__createdAt">{showFormattedDate(note.createdAt, locale)}</p>
      <div className="detail-page__body">{note.body}</div>

      <div className="detail-page__action detail-page__action--labelled">
        <button
          type="button"
          className="action action-secondary"
          onClick={handleArchiveToggle}
          disabled={submitting}
        >
          {note.archived ? text.unarchive : text.archive}
        </button>
        <button
          type="button"
          className="action action-delete"
          onClick={handleDelete}
          disabled={submitting}
        >
          {text.delete}
        </button>
      </div>
    </section>
  );
}

export default DetailPage;
