// src/App.jsx
import { useEffect, useState } from 'react';
import { index as getStarships } from './services/starshipService';
import StarshipSearch from './components/StarshipSearch/StarshipSearch';
import StarshipList from './components/StarshipList/StarshipList';

const App = () => {
  const [starshipsData, setStarshipsData] = useState([]);      // all data
  const [displayedStarships, setDisplayedStarships] = useState([]); // shown list

  useEffect(() => {
    const load = async () => {
      const all = await getStarships();
      setStarshipsData(all);
      setDisplayedStarships(all);
    };
    load();
  }, []);

  const handleSearch = (term) => {
    const q = term.toLowerCase();
    const filtered = starshipsData.filter((s) =>
      s.name.toLowerCase().includes(q)
    );
    setDisplayedStarships(filtered);
  };

  const handleReset = () => setDisplayedStarships(starshipsData);

  const isFiltered = displayedStarships.length !== starshipsData.length;

  return (
    <main>
      <h1>Star Wars API</h1>

      <StarshipSearch
        onSearch={handleSearch}
        onReset={handleReset}
        resultCount={displayedStarships.length}
        showReset={isFiltered}
      />

      <StarshipList starships={displayedStarships} />
    </main>
  );
};

export default App;
