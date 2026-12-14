import { useNavigate } from 'react-router';

const Animal = ({ animal }) => {
  const navigate = useNavigate();

  return (
    <article
      className="animal-card"
      onClick={() => navigate(`/animal/${animal.id}`)}
    >
      <img src={animal.imageUrl} alt={animal.name} />
      <h2>{animal.name}</h2>
      <p>{animal.description}</p>
    </article>
  );
};

export default Animal;