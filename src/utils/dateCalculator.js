export function dateCalculator(endsAt) {
  const expDate = new Date(endsAt);
  const currentDate = new Date();

  const diffInMs = expDate - currentDate;

  const absoluteDiffMs = Math.abs(diffInMs);

  const days = Math.floor(absoluteDiffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((absoluteDiffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((absoluteDiffMs / (1000 * 60)) % 60);
  let remainingTime = `${days}d ${hours}h ${minutes}m`;
  if (days <= 0) {
    remainingTime = `${hours}h ${minutes}m`;
  } else if (hours <= 0) {
    remainingTime = `${minutes}m`;
  } else {
    `${days}d ${hours}h ${minutes}m`;
  }

  return remainingTime;
}

export function checkTime(endsAt) {
  let lessThanOneHour = false;

  const expDate = new Date(endsAt);
  const currentDate = new Date();

  const diffInMs = expDate - currentDate;

  const absoluteDiffMs = Math.abs(diffInMs);

  const days = Math.floor(absoluteDiffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((absoluteDiffMs / (1000 * 60 * 60)) % 24);

  if (days === 0 && hours === 0) {
    lessThanOneHour = true;
  }
  return lessThanOneHour;
}

export function checkExpired(endsAt) {
  let expired = false;

  const expDate = new Date(endsAt);
  const currentDate = new Date();

  const diffInMs = expDate - currentDate;
  if (diffInMs < 0) {
    expired = true;
  }
  return expired;
}
