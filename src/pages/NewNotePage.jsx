import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocaleContext } from '../contexts/LocaleContext';
import { addNote } from '../utils/network-data';

function NewNotePage() {
  const navigate = useNavigate();
  const { text } = useLocaleContext();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    const { error } = await addNote({ title, body });

    if (!error) {
      navigate('/');
      return;
    }

    setSubmitting(false);
  };

  return (
    <section className="add-new-page">
      <div className="page-title">
        <h2>{text.addNoteTitle}</h2>
        <p>{text.addNoteDescription}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="add-new-page__input">
          <p className="add-new-page__input__title__char-limit">
            {text.remainingCharacters}: {50 - title.length}
          </p>

          <input
            type="text"
            className="add-new-page__input__title"
            placeholder={text.titlePlaceholder}
            value={title}
            maxLength={50}
            onChange={(event) => setTitle(event.target.value)}
          />

          <textarea
            className="add-new-page__input__body add-new-page__input__body--textarea"
            placeholder={text.bodyPlaceholder}
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </div>

        <div className="add-new-page__action">
          <button type="submit" className="action" disabled={submitting}>
            {submitting ? text.loading : text.save}
          </button>
        </div>
      </form>
    </section>
  );
}

export default NewNotePage;
