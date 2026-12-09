const REGISTRATIONS_KEY = "cp_registrations";
const SAVED_EVENTS_KEY = "cp_saved_events";

function readList(key) {
  const value = JSON.parse(localStorage.getItem(key) ?? "[]");
  if (!Array.isArray(value)) {
    throw new Error("The stored event data could not be read.");
  }
  return value;
}

export function getSavedEventIds(email) {
  if (!email) return [];

  return readList(SAVED_EVENTS_KEY)
    .filter((entry) => entry.email === email)
    .map((entry) => entry.eventId);
}

export function registerForEvent(event, user) {
  const registrations = readList(REGISTRATIONS_KEY);
  const alreadyRegistered = registrations.some(
    (entry) => entry.eventId === event.id && entry.email === user.email,
  );

  if (alreadyRegistered) return false;

  const registration = {
    eventId: event.id,
    email: user.email,
    name: user.name,
    title: event.title,
    day: event.day,
    month: event.month,
    meta: event.meta,
    at: Date.now(),
  };

  localStorage.setItem(
    REGISTRATIONS_KEY,
    JSON.stringify([...registrations, registration]),
  );
  return true;
}

export function toggleSavedEvent(eventId, email) {
  const savedEvents = readList(SAVED_EVENTS_KEY);
  const matches = (entry) => entry.eventId === eventId && entry.email === email;
  const wasSaved = savedEvents.some(matches);

  const updated = wasSaved
    ? savedEvents.filter((entry) => !matches(entry))
    : [...savedEvents, { eventId, email }];

  localStorage.setItem(SAVED_EVENTS_KEY, JSON.stringify(updated));

  return updated
    .filter((entry) => entry.email === email)
    .map((entry) => entry.eventId);
}