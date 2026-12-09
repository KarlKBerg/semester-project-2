import { dateCalculator } from "../utils/dateCalculator.js";
import { checkTime } from "../utils/dateCalculator.js";
export function renderListing(listing, containerId) {
  const container = document.getElementById(containerId);
  const fallbackImg =
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1920px-No-Image-Placeholder.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail";
  const listingContainer = document.createElement("a");
  listingContainer.href = `listing.html?id=${listing.id}`;
  listingContainer.classList.add(
    "bg-bcg-secondary",
    "flex",
    "flex-col",
    "gap-xs",
    "rounded-md",
    "text-white",
  );

  const listingImg = document.createElement("img");
  listingImg.onerror = () => {
    listingImg.onerror = null;
    listingImg.src = fallbackImg;
  };
  listingImg.src = listing.media?.[0]?.url || fallbackImg;
  listingImg.alt = listing.media?.[0]?.alt;
  listingImg.classList.add(
    "rounded-t-md",
    "w-full",
    "aspect-[4/3]",
    "object-cover",
    "md:aspect-[4/4]",
  );

  const listingInfo = document.createElement("div");
  listingInfo.classList.add(
    "px-xs",
    "flex",
    "flex-col",
    "gap-xs",
    "pb-xs",
    "md:pb-s",
    "md:px-s",
    "flex-1",
  );

  const listingProfile = document.createElement("div");
  listingProfile.classList.add(
    "text-2xs",
    "font-body",
    "flex",
    "gap-xs",
    "items-center",
  );

  const listingProfileTitle = document.createElement("span");
  listingProfileTitle.textContent = "By:";

  const listingProfileName = document.createElement("span");
  listingProfileName.textContent = listing.seller?.name;
  listingProfileName.classList.add("text-blue-400", "underline");

  const listingTitle = document.createElement("h3");
  listingTitle.textContent = listing.title;
  listingTitle.classList.add(
    "text-s",
    "font-bold",
    "font-special",
    "md:text-m",
  );

  const listingDesc = document.createElement("p");
  listingDesc.textContent = listing.description;
  listingDesc.classList.add(
    "text-2xs",
    "font-body",
    "break-words",
    "md:text-xs",
  );

  const listingDetails = document.createElement("div");
  listingDetails.classList.add(
    "font-special",
    "font-bold",
    "text-xs",
    "flex",
    "justify-between",
    "md:text-s",
    "mt-auto",
  );

  const currentBid = document.createElement("span");
  currentBid.textContent = `Credits: ${listing._count.bids}`;

  const timeRemaining = document.createElement("span");
  timeRemaining.textContent = dateCalculator(listing.endsAt);
  if (checkTime(listing.endsAt)) {
    timeRemaining.classList.add("text-red");
  }

  container.appendChild(listingContainer);
  listingContainer.appendChild(listingImg);
  listingContainer.appendChild(listingInfo);
  listingInfo.appendChild(listingProfile);
  listingProfile.appendChild(listingProfileTitle);
  listingProfile.appendChild(listingProfileName);
  listingInfo.appendChild(listingTitle);
  listingInfo.appendChild(listingDesc);
  listingInfo.appendChild(listingDetails);
  listingDetails.appendChild(currentBid);
  listingDetails.appendChild(timeRemaining);
}
