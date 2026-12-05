import { get } from "./apiClient.js";

export async function getListings() {
  const endpoint = "auction/listings?_seller=true";
  const response = await get(endpoint);
  console.log(response.data);
  return response.data;
}
