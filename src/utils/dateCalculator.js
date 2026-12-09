export function dateCalculator(endsAt) {
  const diffInMs = new Date(endsAt) - new Date();

  if (diffInMs <= 0) return "ended";

  const days = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffInMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffInMs / (1000 * 60)) % 60);

  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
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
