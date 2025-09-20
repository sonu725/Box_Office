import { useState } from 'react';
import { searchForShows, searchForPeople } from './../API/tvMaza';
import SearchForm from '../Component/searchForm';
import ShowsGrid from '../Component/Shows/ShowsGrid';
import ActorsGrid from '../Component/Actors/ActorsGrid';
const Home = () => {
  const [apiDate, setApiData] = useState([]);
  const [apiDataError, setApiDataError] = useState(null);

  const onSearch = async ({ q, searchOption }) => {
    try {
      setApiDataError(null);
      if (searchOption === 'shows') {
        const results = await searchForShows(q);
        setApiData(results);
      } else {
        const results = await searchForPeople(q);
        setApiData(results);
      }
    } catch (error) {
      setApiDataError(error);
    }
  };
  const renderApiData = () => {
    if (apiDataError) {
      return <div>Error Occured: {apiDataError.message}</div>;
    }
    // if (searchOption === 'shows') {
    //   return apiDate.map(data =>
    //     data.show ? (
    //       <div key={data.show.id}>{data.show.name}</div>
    //     ) : (
    //       <div key={Math.random()}>Unknown Show</div>
    //     )
    //   );
    // } else {
    //   return apiDate.map(data =>
    //     data.person ? (
    //       <div key={data.person.id}>{data.person.name}</div>
    //     ) : (
    //       <div key={Math.random()}>Unknown Person</div>
    //     )
    //   );
    // }

    if (apiDate?.length === 0) {
      return <div>No results</div>;
    }

    if (apiDate && apiDate.length > 0) {
      return apiDate[0].show ? (
        <ShowsGrid shows={apiDate} />
      ) : (
        <ActorsGrid actors={apiDate} />
      );
    }
    return null;
  };

  return (
    <div>
      <SearchForm onSearch={onSearch} />
      <div>{renderApiData()}</div>
    </div>
  );
};

export default Home;
