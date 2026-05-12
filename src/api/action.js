const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getAPI = async (url) => {
 const response = await fetch(`${API_BASE_URL}${url}`, {
    method: "GET"
});

  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }

  return response.json();
};
