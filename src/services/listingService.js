import { get } from "./apiClient.js";
export const listingsToShow = { count: 8 };
export async function getListings(nrOfListings) {
  const endpoint = `auction/listings?_seller=true&_active=true&limit=${nrOfListings}`;
  const response = await get(endpoint);
  return response.data;
}
