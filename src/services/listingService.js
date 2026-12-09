import { get } from "./apiClient.js";
export const listingsToShow = { count: 8 };
export async function getListings(nrOfListings, sort = "", sortOf = "") {
  let endpoint = `auction/listings?_seller=true&_active=true&limit=${nrOfListings}`;
  if (sort) endpoint += `&sort=${sort}`;
  if (sortOf) endpoint += `&sortOrder=${sortOf}`;
  const response = await get(endpoint);
  return response.data;
}
