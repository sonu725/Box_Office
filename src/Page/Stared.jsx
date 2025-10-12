import { useQuery } from '@tanstack/react-query';
import { useStarredShows } from '../lib/useStaredShows';
import { getShowByIds } from '../API/tvMaza';
import ShowsGrid from '../Component/Shows/ShowsGrid';

const Stared = () => {
  const [starredShowsId] = useStarredShows();

  const { data: starredShows, error: starredShowsError } = useQuery({
    queryKey: ['starred', starredShowsId],
    queryFn: () =>
      getShowByIds(starredShowsId).then(result =>
        result.map(show => ({ show }))
      ),
    refetchOnWindowFocus: false,
  });

  console.log({ starredShows });
  if (starredShows?.length === 0) {
    return <div>No Starred Shows</div>;
  }
  if (starredShows?.length > 0) {
    return <ShowsGrid shows={starredShows} />;
  }
  if (starredShowsError) {
    return <div>Error Occurred.. {starredShowsError.message}</div>;
  }
  return <div>Starred Shows are loading........ </div>;
};

export default Stared;
