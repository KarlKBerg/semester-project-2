import { getListings } from "../services/listingService.js";
import { renderListing } from "./listingCard.js";
import { listingsToShow } from "../services/listingService.js";
import { checkTime } from "../utils/dateCalculator.js";
export async function renderAllListings() {
  try {
    const container = document.getElementById("listings");
    const listings = await getListings(listingsToShow.count);
    if (!container) return;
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
    const listings = await getListings(4);
    if (!container) return;
    container.innerHTML = "";
    listings.forEach((listing) => {
      renderListing(listing, "container");
    });
  } catch (error) {
    console.log(error);
  }
}

export async function renderEndingSoonListings() {
  try {
    const container = document.getElementById("ending-soon");
    const listings = await getListings(4);
    if (!container) return;
    container.innerHTML = "";
    const endsSoon = [];
    listings.forEach((listing) => {
      if (checkTime(listing.endsAt)) {
        endsSoon.push(listing);
        console.log(endsSoon);
      }
    });
    endsSoon.forEach((endingListing) => {
      renderListing(endingListing, "container");
    });
  } catch (error) {
    console.log(error);
  }
}
