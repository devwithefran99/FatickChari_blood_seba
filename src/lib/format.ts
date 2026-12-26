// Donation dates are plain calendar days, so they are read and shown as UTC
// to stop them shifting by a day in other time zones.
export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export const dayName = (date: string) => {
  const days = (Date.parse(date) - Date.parse(todayInDhaka())) / 86_400_000;
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" }).format(
    new Date(date),
  );
};

export const formatTime = (time: string) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(`1970-01-01T${time}:00Z`));

/** Today in Bangladesh as YYYY-MM-DD, the format date inputs use. */
export const todayInDhaka = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());

export const formatTaka = (amount: number) => `৳${new Intl.NumberFormat("en-IN").format(amount)}`;

/** For saved moments such as a payment, shown in Bangladesh time. */
export const formatTimestamp = (timestamp: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(timestamp));
