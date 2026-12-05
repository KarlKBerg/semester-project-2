import { get } from "./apiClient.js";
export const listingsToShow = { count: 8 };
export async function getListings() {
  const endpoint = `auction/listings?_seller=true&_active=true&limit=${listingsToShow.count}`;
  const response = await get(endpoint);
  console.log(response.data);
  return response.data;
}
