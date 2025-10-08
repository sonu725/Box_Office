const ShowMainData = ({ image, name, rating, summary, genres }) => {
  return (
    <div>
      <img
        src={image ? image.original : 'noImage.png'}
        alt={name}
        height="200"
      />

      <div>
        <h1>{name}</h1>
        <div>{rating.average || 'N/A'}</div>
        <div dangerouslySetInnerHTML={{ __html: summary }} />
        Genres:
        <div>
          {genres.map(genre => (
            <span key={genre}>{genre}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShowMainData;
