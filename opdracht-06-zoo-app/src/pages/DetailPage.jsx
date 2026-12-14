import { Link, useParams } from 'react-router';
import animals from '../animals';

const DetailPage = () => {
  const { id } = useParams();
  const animal = animals.find((item) => item.id === Number(id));

  if (!animal) {
    return <h1>Dier niet gevonden</h1>;
  }

  return (
    <main className="detail-page">
      <Link to="/">Terug naar overzicht</Link>
      <h1>{animal.name}</h1>
      <img src={animal.imageUrl} alt={animal.name} />
      <p><strong>Soort:</strong> {animal.name}</p>
      <p><strong>Leefgebied:</strong> {animal.habitat}</p>
      <p>{animal.description}</p>
    </main>
  );
};

export default DetailPage;
