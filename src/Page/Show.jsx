//import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getShowById } from '../API/tvMaza';
import { useQuery } from '@tanstack/react-query';
import ShowMainData from '../Component/Shows/ShowMainData';
import Details from '../Component/Shows/Details';
import Season from '../Component/Shows/Season';
import Cast from '../Component/Shows/Cast';
//const useShowById = showId => {
// const [showData, setShowData] = useState(null);
// const [showError, setShowError] = useState(null);

//   useEffect(() => {
//     async function fetchdata() {
//       try {
//         const data = await getShowById(showId);
//         setShowData(data);
//       } catch (error) {
//         setShowError(error);
//       }
//     }
//     fetchdata();
//   }, [showId]);
//   return { showData, showError };
// };

const Show = () => {
  const { showId } = useParams();
  // const { showData, showError } = useShowById(showId);
  const { data: showData, error: showError } = useQuery({
    queryKey: ['show', showId],
    queryFn: () => getShowById(showId),
    refetchOnWindowFocus: false,
  });

  const navigateTo = useNavigate();

  const onGoBack = () => {
    navigateTo('/');
  };

  if (showError) return <div>we have an error: {showError.message}</div>;

  if (showData)
    return (
      <div>
        <button type="button" onClick={onGoBack}>
          Go Back to Home
        </button>
        <ShowMainData
          image={showData.image}
          name={showData.name}
          rating={showData.rating}
          summary={showData.summary}
          genres={showData.genres}
        />
        <div>
          <h2>Details</h2>
          <Details
            status={showData.status}
            premiered={showData.premiered}
            network={showData.network}
          />
        </div>
        <div>
          <h2>Season</h2>
          <Season season={showData._embedded.seasons} />
        </div>
        <div>
          <h2>Cast</h2>
          <Cast cast={showData._embedded.cast} />
        </div>
      </div>
    );

  return <div>Data is loading...</div>;
};

export default Show;
