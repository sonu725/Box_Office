import { SearchCard, SearchImgWrapper } from '../Common/SearchCard';
const ShowActors = ({ name, image, country, birthday, deathday, gender }) => {
  return (
    <SearchCard>
      <SearchImgWrapper>
        <img src={image} alt={name} />
      </SearchImgWrapper>
      <h1>
        {name} {!!gender && `(${gender})`}
      </h1>
      <p>{country ? `comes from ${country}` : 'No Country Unknown'}</p>
      {!!birthday && <p>Born {birthday}</p>}
      <p>{deathday ? `Died ${deathday}` : 'Alive'}</p>
    </SearchCard>
  );
};

export default ShowActors;
