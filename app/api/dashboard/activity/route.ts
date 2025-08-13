// /api/dashboard/activities/route.ts
import { NextResponse, NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';

// This is the singleton pattern. It ensures only one instance of PrismaClient is created.
// This is the most common and effective fix for the "TypeError: Cannot read properties of undefined"
// error when using Prisma with Next.js development server's hot-reloading.
const prismaClientSingleton = () => {
    return new PrismaClient();
};

declare const globalThis: {
    prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export async function GET(request: NextRequest) {
    try {
        // --- WARNING: AUTHENTICATION REMOVED FOR DEVELOPMENT ---
        // This route now bypasses any authentication checks and will
        // always return data. This is insecure and should be updated
        // with a proper authentication method (e.g., JWT) in a production environment.

        // Fetch recent activities
        const [projects, events, news, contacts, users] = await Promise.all([
            prisma.projects.findMany({
                take: 5,
                orderBy: { created_at: 'desc' },
                select: { title: true, created_at: true }
            }),
            prisma.events.findMany({
                take: 5,
                orderBy: { created_at: 'desc' },
                select: { title: true, created_at: true }
            }),
            prisma.news.findMany({
                take: 5,
                orderBy: { created_at: 'desc' },
                select: { title: true, created_at: true }
            }),
            prisma.contact_messages.findMany({
                take: 5,
                orderBy: { created_at: 'desc' },
                select: { name: true, created_at: true }
            }),
            prisma.users.findMany({
                take: 5,
                orderBy: { created_at: 'desc' },
                select: { email: true, created_at: true }
            }),
        ]);

        // Combine and sort activities
        const activities = [
            ...projects.map(p => ({ type: 'project', name: p.title, created_at: p.created_at })),
            ...events.map(e => ({ type: 'event', name: e.title, created_at: e.created_at })),
            ...news.map(n => ({ type: 'news', name: n.title, created_at: n.created_at })),
            ...contacts.map(c => ({ type: 'contact', name: c.name, created_at: c.created_at })),
            ...users.map(u => ({ type: 'user', name: u.email, created_at: u.created_at })),
        ]
            .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
            .slice(0, 5);

        return NextResponse.json({ activities }, { status: 200 });
    } catch (error) {
        console.error('Error fetching activities:', error);
        // Changed the error message to reflect the new logic
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// In development, ensure the global Prisma instance is re-used.
if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma;
