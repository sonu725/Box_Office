import ShowCard from './ShowCard';

const ShowsGrid = ({ shows }) => {
  return (
    <div>
      {shows.map(data => (
        <ShowCard
          key={data.show.id}
          id={data.show.id}
          name={data.show.name}
          summary={data.show.summary}
          image={data.show.image ? data.show.image.medium : '/noImage.png'}
        />
      ))}
    </div>
  );
};

export default ShowsGrid;
