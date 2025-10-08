const BaseUrl = 'https://api.tvmaze.com';

const apiGet = async queryString => {
  //throw new Error('Somethinh Bad Happened');

  const response = await fetch(`${BaseUrl}${queryString}`);

  const Body = await response.json();
  return Body;
};

export const searchForShows = query => apiGet(`/search/shows?q=${query}`);
export const searchForPeople = query => apiGet(`/search/people?q=${query}`);
export const getShowById = showId =>
  apiGet(`/shows/${showId}?embed[]=seasons&embed[]=cast`);
