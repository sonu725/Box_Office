import ShowCard from './ShowCard';
import { FlexGrid } from '../Common/FlexGrid';
// import { useReducer, useEffect } from 'react';

import { useStarredShows } from '../../lib/useStaredShows';

const ShowsGrid = ({ shows }) => {
  const [starredShows, dispatchStarred] = useStarredShows();
  const onStarClickMe = showId => {
    const isStarred = starredShows.includes(showId);

    if (isStarred) {
      dispatchStarred({ type: 'UNSTART', showId });
    } else {
      dispatchStarred({ type: 'START', showId });
    }
  };
  return (
    <FlexGrid>
      {shows.map(data => (
        <ShowCard
          key={data.show.id}
          id={data.show.id}
          name={data.show.name}
          summary={data.show.summary}
          image={data.show.image ? data.show.image.medium : '/noImage.png'}
          onStarClickMe={onStarClickMe}
          isStarred={starredShows.includes(data.show.id)}
        />
      ))}
    </FlexGrid>
  );
};

export default ShowsGrid;
