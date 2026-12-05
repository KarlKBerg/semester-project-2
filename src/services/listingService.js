import { get } from "./apiClient.js";

export async function getListings() {
  const endpoint = "auction/listings?_seller=true&_active=true";
  const response = await get(endpoint);
  console.log(response.data);
  return response.data;
}
