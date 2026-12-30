"use client";

import { fillStatusDays, StatusBars, toIsoDate, useStatusToday, type StatusIncident } from "@/components/block/status-bars";
import { cn } from "@/lib/utils";

const STATUS_DAYS = 60;
const DAY_MS = 86_400_000;

type DemoIncident = StatusIncident & { daysAgo: number; minutes: number };

const demoServices: { label: string; incidents: DemoIncident[] }[] = [
  { label: "API", incidents: [
    { daysAgo: 41, title: "Slow responses", minutes: 14 },
    { daysAgo: 12, title: "Deploy rolled back", minutes: 23, status: "down" },
  ] },
  { label: "Dashboard", incidents: [
    { daysAgo: 27, title: "Charts loading slowly", minutes: 32 },
  ] },
  { label: "Webhooks", incidents: [
    { daysAgo: 48, title: "Delivery paused", minutes: 11, status: "down" },
    { daysAgo: 19, title: "Retries delayed", minutes: 18 },
    { daysAgo: 6, title: "Retries delayed", minutes: 9 },
  ] },
];

/** Incidents are placed relative to today, so the visible range always has something to inspect. */
export function StatusDemo({ className }: { className?: string }) {
  const today = useStatusToday();
  const now = today ? Date.parse(today) : null;

  return (
    <div className={cn("flex w-full flex-col gap-7", className)}>
      {demoServices.map(({ label, incidents }) => (
        <StatusBars
          key={label}
          label={label}
          maxDays={STATUS_DAYS}
          loading={now === null}
          days={now === null ? [] : fillStatusDays(
            toIsoDate(now - (STATUS_DAYS - 1) * DAY_MS),
            toIsoDate(now),
            incidents.map(({ daysAgo, ...incident }) => ({
              date: toIsoDate(now - daysAgo * DAY_MS),
              [incident.status === "down" ? "downtime" : "degraded"]: incident.minutes,
              incidents: [incident],
            })),
          )}
        />
      ))}
    </div>
  );
}
