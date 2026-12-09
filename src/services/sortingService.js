import { renderListing } from "../components/listingCard.js";
import { getListings, listingsToShow } from "./listingService.js";

export function sortingService() {
  const sorter = document.getElementById("sort-by");
  if (!sorter) return;

  sorter.addEventListener("change", async (event) => {
    const [field, order] = event.target.value.split("-");
    const container = document.getElementById("listings");
    if (!container) return;
    if (field === "date") {
      const listings = await getListings(
        listingsToShow.count,
        "created",
        order,
      );
      container.innerHTML = "";
      listings.forEach((listing) => {
        renderListing(listing, "listings");
      });
    }
  });
}
