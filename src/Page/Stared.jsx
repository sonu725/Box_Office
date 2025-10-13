import { useQuery } from '@tanstack/react-query';
import { useStarredShows } from '../lib/useStaredShows';
import { getShowByIds } from '../API/tvMaza';
import ShowsGrid from '../Component/Shows/ShowsGrid';
import { TextCenter } from '../Component/Common/TextCenter';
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
    return <TextCenter>No Starred Shows</TextCenter>;
  }
  if (starredShows?.length > 0) {
    return <ShowsGrid shows={starredShows} />;
  }
  if (starredShowsError) {
    return (
      <TextCenter>Error Occurred.. {starredShowsError.message}</TextCenter>
    );
  }
  return <TextCenter>Starred Shows are loading........ </TextCenter>;
};

export default Stared;
