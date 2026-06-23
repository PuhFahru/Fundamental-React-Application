import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import LoadingIndicator from '../components/LoadingIndicator';
import NoteList from '../components/NoteList';
import SearchBar from '../components/SearchBar';
import { useLocaleContext } from '../contexts/LocaleContext';
import { getActiveNotes } from '../utils/network-data';

function HomePage() {
  const { text } = useLocaleContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const keyword = searchParams.get('keyword') || '';

  useEffect(() => {
    async function fetchNotes() {
      setLoading(true);
      const { error, data } = await getActiveNotes();

      if (!error) {
        setNotes(data);
      }

      setLoading(false);
    }

    fetchNotes();
  }, []);

  const filteredNotes = notes.filter((note) => (
    note.title.toLowerCase().includes(keyword.toLowerCase())
  ));

  const handleKeywordChange = (value) => {
    if (value) {
      setSearchParams({ keyword: value });
      return;
    }

    setSearchParams({});
  };

  return (
    <section className="page">
      <div className="page-title">
        <h2>{text.activeNotesTitle}</h2>
        <p>{text.activeNotesDescription}</p>
      </div>

      <SearchBar
        keyword={keyword}
        onKeywordChange={handleKeywordChange}
        placeholder={text.searchActivePlaceholder}
      />

      {loading ? (
        <LoadingIndicator message={text.loadingNotes} />
      ) : (
        <NoteList notes={filteredNotes} emptyMessage={text.emptyNotes} />
      )}

      <div className="homepage__action">
        <Link to="/notes/new" className="action action-link" aria-label={text.navNew}>
          +
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
