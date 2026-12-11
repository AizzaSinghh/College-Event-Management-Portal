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

function registrationsForStudent(registrations, email) {
  const publishedById = new Map(
    getPublishedEvents().map((event) => [event.id, event]),
  );

  return registrations
    .filter((entry) => entry.email === email)
    .flatMap((entry) => {
      // Both versions generate organizer-created event IDs with this prefix.
      if (!entry.eventId.startsWith("event-")) return [entry];

      const event = publishedById.get(entry.eventId);
      if (!event) return [];

      const date = new Date(`${event.date}T00:00:00`);
      const hasValidDate = !Number.isNaN(date.getTime());

      return [
        {
          ...entry,
          title: event.title,
          day: hasValidDate ? event.date.slice(-2) : entry.day,
          month: hasValidDate
            ? date.toLocaleDateString("en", { month: "short" }).toUpperCase()
            : entry.month,
          meta: event.venue,
        },
      ];
    });
}

export function getRegistrations(email) {
  return registrationsForStudent(readList(REGISTRATIONS_KEY), email);
}

export function cancelRegistration(eventId, email) {
  const remaining = readList(REGISTRATIONS_KEY).filter(
    (entry) => !(entry.eventId === eventId && entry.email === email),
  );

  const visibleRegistrations = registrationsForStudent(remaining, email);
  localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(remaining));

  return visibleRegistrations;
}
const EVENTS_KEY = "cp_events";

export function getPublishedEvents() {
  return readList(EVENTS_KEY).filter(
    (event) => event.owner && event.owner !== "system",
  );
}

export function getOrganizerEvents(email) {
  return readList(EVENTS_KEY).filter((event) => event.owner === email);
}

export function getOrganizerRegistrations(email) {
  const eventIds = new Set(getOrganizerEvents(email).map((event) => event.id));

  return readList(REGISTRATIONS_KEY)
    .filter((entry) => eventIds.has(entry.eventId))
    .sort((first, second) => second.at - first.at);
}

export function saveOrganizerEvent(email, details, eventId = null) {
  const events = readList(EVENTS_KEY);

  if (eventId === null) {
    events.push({
      ...details,
      id: `event-${crypto.randomUUID()}`,
      owner: email,
    });
  } else {
    const index = events.findIndex(
      (event) => event.id === eventId && event.owner === email,
    );

    if (index === -1) {
      throw new Error("This event is no longer available to edit.");
    }

    events[index] = { ...events[index], ...details };
  }

  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
}

export function deleteOrganizerEvent(email, eventId) {
  const events = readList(EVENTS_KEY);
  const index = events.findIndex(
    (event) => event.id === eventId && event.owner === email,
  );

  if (index === -1) {
    throw new Error("This event is no longer available to delete.");
  }

  events.splice(index, 1);
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
}