import { getListings } from "../services/listingService.js";
import { renderListing } from "./listingCard.js";
import { listingsToShow } from "../services/listingService.js";
import { checkTime } from "../utils/dateCalculator.js";
export async function renderAllListings() {
  try {
    const container = document.getElementById("listings");
    if (!container) return;
    const listings = await getListings(listingsToShow.count);

    container.innerHTML = "";
    listings.forEach((listing) => {
      renderListing(listing, "listings");
    });
  } catch (error) {
    console.log(error);
  }
}
export async function renderNewListings() {
  try {
    const container = document.getElementById("new-listings");
    if (!container) return;
    const listings = await getListings(4, "created", "desc");

    container.innerHTML = "";
    listings.forEach((listing) => {
      renderListing(listing, "new-listings");
    });
  } catch (error) {
    console.log(error);
  }
}

export async function renderEndingSoonListings() {
  try {
    const container = document.getElementById("ending-soon");
    if (!container) return;
    const listings = await getListings(4, "endsAt", "asc");

    container.innerHTML = "";
    const endsSoon = listings.filter((listing) => checkTime(listing.endsAt));

    if (endsSoon.length === 0) {
      container.textContent = "No listings ending within an hour!";
    }
    endsSoon.forEach((endingListing) => {
      renderListing(endingListing, "ending-soon");
    });
  } catch (error) {
    console.log(error);
  }
}
