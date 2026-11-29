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

const venueName = "Ultra Winds Mountain Resort";
const venueAddress = "Convention Center Access Rd, Brgy. Pualas, Baungon, 8707 Bukidnon";
const mapQuery = encodeURIComponent(`${venueName}, ${venueAddress}, Philippines`);

export const wedding = {
  bride,
  groom,
  couple: `${groom} & ${bride}`,
  date: dateFormat.format(weddingDate),
  arrival: eventTime("14:00"),
  ceremony: eventTime("15:00"),
  reception: eventTime("17:00"),
  venue: { name: venueName, address: venueAddress, locality: "Baungon, Bukidnon" },
  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
  invitationUrl: "https://tutorialscience.my.canva.site/tylor-nina-you-re-invited/the-details",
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
