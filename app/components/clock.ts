// Keep the original phase even if the browser suspends several intervals.
export function tick(now: number, deadline: number, period: number) {
  const due = now >= deadline;
  const next = due
    ? deadline + (Math.floor((now - deadline) / period) + 1) * period
    : deadline;
  return { due, next, seconds: Math.ceil((next - now) / 1000) };
}
