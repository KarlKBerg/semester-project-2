import { get } from "./apiClient.js";
export const listingsToShow = { count: 8 };
export async function getListings(nrOfListings, sort = "", sortOf = "") {
  const endpoint = `auction/listings?_seller=true&_active=true&limit=${nrOfListings}&${sort}&${sortOf}`;
  const response = await get(endpoint);
  return response.data;
}
