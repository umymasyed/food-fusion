export function reminders(start: number, now = Date.now()) {
  return [120, 30].map((m) => start - m * 60000).filter((at) => at > now);
}
