import { formatDistanceToNow } from "date-fns";

export const formatLocalTime = (utcTimestamp: string) => {
  const utcDate = new Date(utcTimestamp);
  const timezoneOffset = new Date().getTimezoneOffset() * 60 * 1000;
  const localDate = new Date(utcDate.getTime() - timezoneOffset);
  return formatDistanceToNow(localDate, { addSuffix: true });
};
