// Bangladesh timezone e ajker tarikh ber kora
export function getTodayDhakaDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const map = {};
  for (const { type, value } of parts) {
    map[type] = value;
  }

  return `${map.year}-${map.month}-${map.day}`;
}

// Date-only string validate kore future kina check kora
export function isValidFutureDate(dateStr) {
  if (typeof dateStr !== "string") return false;

  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const parsed = new Date(Date.UTC(year, month - 1, day));
  const isRealDate =
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day;

  if (!isRealDate) return false;

  return dateStr > getTodayDhakaDate();
}

// Timezone shift chara event date format kora
export function formatEventDate(dateStr) {
  if (!dateStr) return "Date not available";

  // UTC te parse kore tarikh ekdin pichano atkano
  const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const [, year, month, day] = match;
    const utcDate = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    return utcDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  }

  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return String(dateStr);

  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Dhaka",
  });
}

export function isPastEventDate(dateStr) {
  if (!dateStr) return false;
  const normalized = String(dateStr).slice(0, 10);
  return normalized < getTodayDhakaDate();
}
