import ShowCard from './ShowCard';
// import { useReducer, useEffect } from 'react';

import { useStarredShows } from '../../lib/useStaredShows';

// const usePersistedReducer = (reducer, initialState, localStorageKey) => {
//   const [state, dispatch] = useReducer(reducer, initialState, initial => {
//     const persistValue = localStorage.getItem(localStorageKey);
//     return persistValue ? JSON.parse(persistValue) : initial;
//   });
//   useEffect(() => {
//     localStorage.setItem(localStorageKey, JSON.stringify(state));
//   }, [state, localStorageKey]);

//   return [state, dispatch];
// };

// const starredShowsReducer = (currentStarred, action) => {
//   switch (action.type) {
//     case 'START':
//       return currentStarred.concat(action.showId);
//     case 'UNSTAR':
//       return currentStarred.filter(showId => showId !== action.showId);
//     default:
//       return currentStarred;
//   }
// };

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
    <div>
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
    </div>
  );
};

export default ShowsGrid;
