import { formatDistanceToNow } from "date-fns";

// This function is used to format the time of a post to the local time of the user browser
export const formatLocalTime = (utcTimestamp: string) => {
  const utcDate = new Date(utcTimestamp);
  const timezoneOffset = new Date().getTimezoneOffset() * 60 * 1000;
  const localDate = new Date(utcDate.getTime() - timezoneOffset);
  return formatDistanceToNow(localDate, { addSuffix: true });
};
