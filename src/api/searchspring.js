const SITE_ID = import.meta.env.VITE_SEARCHSPRING_SITE_ID;
const API_URL = import.meta.env.VITE_SEARCHSPRING_API_URL;

export const searchProducts=async(searchQuery, page = 1) =>{
  if (!SITE_ID || !API_URL) {
    throw new Error('Missing Searchspring environment configuration.');
  }

  const params = new URLSearchParams({
    siteId: SITE_ID,
    q: searchQuery,
    resultsFormat: 'native',
    page: String(page),
  });

  const response = await fetch(`${API_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Search request failed with status ${response.status}.`);
  }

  return response.json();
}
