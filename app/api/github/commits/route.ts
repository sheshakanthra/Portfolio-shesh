import { NextResponse } from "next/server";
import { profile } from "@/data/content";

export const runtime = "nodejs";
export const revalidate = 600; // 10m

type Commit = { message: string; repo: string; date: string; url: string };

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const user = profile.githubUser;

  try {
    const res = await fetch(
      `https://api.github.com/users/${user}/events/public?per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        next: { revalidate: 600 },
      }
    );
    if (!res.ok) return NextResponse.json({ commits: [] as Commit[] });

    const events: {
      type: string;
      created_at: string;
      repo: { name: string };
      payload?: {
        commits?: { message: string; sha: string }[];
      };
    }[] = await res.json();

    const commits: Commit[] = [];
    for (const ev of events) {
      if (ev.type !== "PushEvent" || !ev.payload?.commits?.length) continue;
      const last = ev.payload.commits[ev.payload.commits.length - 1];
      const repoShort = ev.repo.name.split("/")[1] ?? ev.repo.name;
      commits.push({
        message: last.message.split("\n")[0].slice(0, 80),
        repo: repoShort,
        date: ev.created_at,
        url: `https://github.com/${ev.repo.name}/commit/${last.sha}`,
      });
      if (commits.length >= 5) break;
    }

    return NextResponse.json({ commits });
  } catch {
    return NextResponse.json({ commits: [] as Commit[] });
  }
}
