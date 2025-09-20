import ShowActors from './ShowActors';
const actorsGrid = ({ actors }) => {
  return (
    <div>
      {actors.map(data => (
        <ShowActors
          key={data.person.id}
          name={data.person.name}
          country={data.person.country ? data.person.country.name : null}
          birthday={data.person.birthday}
          deathday={data.person.deathday}
          gender={data.person.gender}
          image={data.person.image ? data.person.image.medium : '/noImage.png'}
        />
      ))}
    </div>
  );
};

export default actorsGrid;
