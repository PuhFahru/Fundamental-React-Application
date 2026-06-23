import React from 'react';

function SearchBar({ keyword, onKeywordChange, placeholder }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={placeholder}
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
