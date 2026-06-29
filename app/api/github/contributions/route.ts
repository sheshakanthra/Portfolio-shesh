import { NextResponse } from "next/server";
import { profile } from "@/data/content";

export const runtime = "nodejs";
export const revalidate = 3600; // 1h

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

/**
 * Builds a 52x7 contribution grid. GitHub's official contribution graph is
 * only exposed via GraphQL (needs a token). To keep this working with ZERO
 * env vars, we approximate intensity from public push/event activity, and —
 * if GITHUB_TOKEN is present — use the GraphQL contributions calendar for
 * exact data. Either way the route returns the same shape.
 */
export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const user = profile.githubUser;

  try {
    if (token) {
      const exact = await fromGraphQL(user, token);
      if (exact) return NextResponse.json(exact);
    }
    const approx = await fromPublicEvents(user);
    return NextResponse.json(approx);
  } catch {
    return NextResponse.json(emptyGrid());
  }
}

async function fromGraphQL(user: string, token: string) {
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: user } }),
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  const json = await res.json();
  const cal =
    json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return null;

  const days: Day[] = [];
  for (const w of cal.weeks) {
    for (const d of w.contributionDays) {
      days.push({
        date: d.date,
        count: d.contributionCount,
        level: levelFor(d.contributionCount),
      });
    }
  }
  return {
    total: cal.totalContributions as number,
    days,
    streak: currentStreak(days),
    source: "graphql" as const,
  };
}

async function fromPublicEvents(user: string) {
  // Public, unauthenticated. Last ~90 days of events.
  const counts = new Map<string, number>();
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(
      `https://api.github.com/users/${user}/events/public?per_page=100&page=${page}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) break;
    const events: { type: string; created_at: string; payload?: { size?: number } }[] =
      await res.json();
    if (!events.length) break;
    for (const ev of events) {
      const date = ev.created_at.slice(0, 10);
      const weight =
        ev.type === "PushEvent" ? ev.payload?.size ?? 1 : 1;
      counts.set(date, (counts.get(date) ?? 0) + weight);
    }
    if (events.length < 100) break;
  }

  const days = buildGrid((date) => counts.get(date) ?? 0);
  const total = days.reduce((n, d) => n + d.count, 0);
  return { total, days, streak: currentStreak(days), source: "events" as const };
}

function buildGrid(countFor: (date: string) => number): Day[] {
  const days: Day[] = [];
  const today = new Date();
  // align to last full week (Saturday)
  const end = new Date(today);
  end.setDate(end.getDate() + (6 - end.getDay()));
  const start = new Date(end);
  start.setDate(start.getDate() - (52 * 7 - 1));
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    const future = d > today;
    const count = future ? 0 : countFor(iso);
    days.push({ date: iso, count, level: future ? 0 : levelFor(count) });
  }
  return days;
}

function emptyGrid() {
  const days = buildGrid(() => 0);
  return { total: 0, days, streak: 0, source: "empty" as const };
}

function levelFor(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function currentStreak(days: Day[]): number {
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    // skip a trailing future/empty today gracefully
    if (days[i].count > 0) streak++;
    else if (streak > 0) break;
    else if (i < days.length - 1) break;
  }
  return streak;
}
