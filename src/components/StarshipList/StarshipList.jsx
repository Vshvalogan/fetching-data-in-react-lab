// src/components/StarshipList/StarshipList.jsx
import StarshipCard from '../StarshipCard/StarshipCard';

const StarshipList = ({ starships }) => {
  if (!starships.length) return <p>Loading...</p>;

  return (
    <section>
      <h2>Starships</h2>
      <ul>
        {starships.map((ship) => (
          <StarshipCard key={ship.name} ship={ship} />
        ))}
      </ul>
    </section>
  );
};

export default StarshipList;
