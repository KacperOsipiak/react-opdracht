import animals from '../animals';
import Animal from '../components/Animal';

const HomePage = () => {
  return (
    <main>
      <h1>Dieren in de dierentuin</h1>
      <section className="animal-list">
        {animals.map((animal) => (
          <Animal key={animal.id} animal={animal} />
        ))}
      </section>
    </main>
  );
};

export default HomePage;
