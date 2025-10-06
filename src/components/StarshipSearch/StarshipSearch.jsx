// src/components/StarshipSearch/StarshipSearch.jsx
import { useState } from 'react';

const StarshipSearch = ({ onSearch, onReset, resultCount, showReset }) => {
  const [term, setTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(term);           
    setTerm('');                 
  };

  

  return (
    <section>
      <h2>Search</h2>
      <p className="search-meta">Number of results: {resultCount}</p>
      

      <form onSubmit={handleSubmit}>
        <label>
          Search Term:&nbsp;
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>
        <button type="submit">Search</button>

        {showReset && (
          <button
            type="button"
            onClick={() => {
              onReset();
            }}
          >
            Show all starships
          </button>
        )}
      </form>
    </section>
  );
};

export default StarshipSearch;