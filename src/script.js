import {
  renderAllListings,
  renderEndingSoonListings,
  renderNewListings,
} from "./components/listingsController.js";
import { sortingService } from "./services/sortingService.js";
import { mobileMenuController } from "./components/MobileMenuController.js";
import { listingsToShow } from "./services/listingService.js";
renderAllListings();
sortingService();
renderEndingSoonListings();
renderNewListings();
mobileMenuController();

document.getElementById("load-more-btn").addEventListener("click", () => {
  listingsToShow.count += 4;
  renderAllListings();
});
