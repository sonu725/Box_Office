const Season = ({ season }) => {
  return (
    <div>
      <p>Seasons in total : {season.length}</p>
      <p>
        Episoded in total :{' '}
        {season.reduce((sum, seasons) => sum + seasons.episodeOrder, 0)}
      </p>

      <div>
        {season.map(seasons => (
          <div key={seasons.id}>
            <p>Season {seasons.number}</p>
            <p>Episodes: {seasons.episodeOrder}</p>

            <div>
              Aired : {seasons.premiereDate}-{seasons.endDate}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Season;
