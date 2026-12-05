import { renderListings } from "./components/listingsController.js";
import { mobileMenuController } from "./components/MobileMenuController.js";
import { listingsToShow } from "./services/listingService.js";
renderListings();
mobileMenuController();

document.getElementById("load-more-btn").addEventListener("click", () => {
  listingsToShow.count += 4;
  renderListings();
});
