import { getListings } from "../services/listingService.js";
import { renderListing } from "./listingCard.js";
export async function renderListings() {
  try {
    const container = document.getElementById("listings");
    const listings = await getListings();
    if (!container) return;
    container.innerHTML = "";
    listings.forEach((listing) => {
      renderListing(listing, "listings");
    });
  } catch (error) {
    console.log(error);
  }
}
