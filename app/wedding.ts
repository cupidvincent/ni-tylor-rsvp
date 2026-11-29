const localDate = "2027-01-29";
const rsvpDeadlineDate = "2026-12-20";
const bride = "Niña";
const groom = "Tylor";
const timeZone = "Asia/Manila";
const weddingDate = new Date(`${localDate}T00:00:00+08:00`);
const day = 24 * 60 * 60 * 1000;
const deadline = new Date(`${rsvpDeadlineDate}T00:00:00+08:00`);
const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone,
  month: "long",
  day: "numeric",
  year: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone,
  hour: "numeric",
  minute: "2-digit",
});

function eventTime(localTime: string) {
  const dateTime = `${localDate}T${localTime}:00+08:00`;
  return { dateTime, label: timeFormat.format(new Date(dateTime)) };
}

export const wedding = {
  bride,
  groom,
  couple: `${groom} & ${bride}`,
  date: dateFormat.format(weddingDate),
  ceremony: eventTime("15:00"),
  weekday: new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
  }).format(weddingDate),
  deadline: dateFormat.format(deadline),
  closesAt: deadline.getTime() + day,
};

export function rsvpIsClosed() {
  return Date.now() >= wedding.closesAt;
}
