export function cycleAt(events, now = new Date()) {
  const seconds = now.getTime() / 1000;
  if (!Number.isFinite(seconds) || seconds < events[0] || seconds >= events.at(-1)) return null;
  let low = 0, high = events.length - 1;
  while (low + 1 < high) {
    const mid = Math.floor((low + high) / 2);
    if (events[mid] <= seconds) low = mid;
    else high = mid;
  }
  const index = low % 8;
  const start = low - index;
  if (start + 8 >= events.length) return null;
  return {
    index,
    start: new Date(events[start] * 1000),
    end: new Date(events[start + 8] * 1000),
    times: events.slice(start, start + 9).map(s => new Date(s * 1000))
  };
}

export function formatInstant(date, lang, zone) {
  return new Intl.DateTimeFormat(lang, {
    timeZone: zone, dateStyle: "medium", timeStyle: "short"
  }).format(date);
}

export function calendarFile(times, titles, now = new Date(), resource = null) {
  const stamp = date => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sacred Sovereign Rising//Lunar Calendar//EN", "CALSCALE:GREGORIAN"];
  const publicPages = new Set(["https://sacredsovereignrising.com/", "https://sacredsovereignrising.com/journey/", "https://sacredsovereignrising.com/es/seis-lunas/"]);
  const link = resource && publicPages.has(resource.url) ? ["URL:"+resource.url] : [];
  if (link.length && resource.notice) link.push("DESCRIPTION:El enlace abre una página en inglés.");
  times.slice(0, 8).forEach((date, i) => {
    lines.push("BEGIN:VEVENT", "UID:moon-" + stamp(date) + "@sacredsovereignrising.com",
      "DTSTAMP:" + stamp(now), "DTSTART:" + stamp(date), "TRANSP:TRANSPARENT",
      "SUMMARY:" + titles[i].replaceAll("\\","\\\\").replaceAll(",","\\,").replaceAll(";","\\;").replace(/[\r\n]+/g," "),
      ...link, "END:VEVENT");
  });
  return lines.concat("END:VCALENDAR","").join("\r\n");
}
