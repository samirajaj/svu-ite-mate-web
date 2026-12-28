// Contract 1.0.0. Keep this file and its tests identical across both repositories.
const partsByZone = new Map<string, Intl.DateTimeFormat>();
function wallTime(instant: number, zone: string) {
  let formatter = partsByZone.get(zone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    partsByZone.set(zone, formatter);
  }
  const values = Object.fromEntries(
    formatter.formatToParts(instant).map((part) => [part.type, part.value]),
  );
  return Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute),
    Number(values.second),
  );
}

// Sample both offsets across a clock change. A gap or a fold requires a human decision.
export function resolveLocalTime(input: string, zone: string): number | null {
  if (!/^20\d\d-\d\d-\d\dT\d\d:\d\d(:\d\d)?$/.test(input)) return null;
  const timestamp = input.length === 16 ? input + ":00" : input;
  const naive = Date.parse(timestamp + "Z");
  if (
    !Number.isFinite(naive) ||
    new Date(naive).toISOString().slice(0, 19) !== timestamp
  )
    return null;
  try {
    const candidates = new Set<number>();
    for (const day of [-1, 0, 1]) {
      const probe = naive + day * 86400000;
      const candidate = naive - (wallTime(probe, zone) - probe);
      if (wallTime(candidate, zone) === naive) candidates.add(candidate);
    }
    return candidates.size === 1 ? ([...candidates][0] ?? null) : null;
  } catch (e) {
    if (e instanceof RangeError) return null;
    throw e;
  }
}
