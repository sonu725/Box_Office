const Cast = ({ cast }) => {
  if (!cast || cast.length === 0) {
    return <div>No cast available</div>;
  }
  return (
    <div>
      {cast.map(({ person, character, voice }) => (
        <div key={person.id}>
          <div>
            <img
              src={person.image ? person.image.medium : '/noImage'}
              alt="person.name"
            />
          </div>
          <div>
            {person.name} | {character.name} {voice && '| Voiceover'}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cast;
