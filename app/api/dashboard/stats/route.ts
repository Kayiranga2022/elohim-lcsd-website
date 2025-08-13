// app/api/dashboard/stats/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// --- Prisma Singleton ---
const prisma = globalThis.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma;

export async function GET() {
  try {
    // Fetch counts for dashboard stats
    const [projectsCount, eventsCount, newsCount, usersCount, donationsCount] = await Promise.all([
      prisma.projects.count(),
      prisma.events.count(),
      prisma.news.count(),
      prisma.users.count(),
      prisma.donations.count()
    ]);

    const stats = {
      projects: projectsCount,
      events: eventsCount,
      news: newsCount,
      users: usersCount,
      donations: donationsCount
    };

    return NextResponse.json(stats, { status: 200 });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
