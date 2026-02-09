import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import db from '@/config/db'

export async function POST(req: NextRequest) {
    const user = await currentUser();
    const userEmail = user?.primaryEmailAddress?.emailAddress;

    if (!user || !userEmail) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userResult = await db.select().from(usersTable)
        .where(eq(usersTable.email, userEmail));

    if (userResult.length > 0) {
        return NextResponse.json({ user: userResult[0] });
    }

    const result = await db.insert(usersTable).values({
        name: user.fullName ?? 'NA',
        email: userEmail,
        credits: 2
    }).returning();

    return NextResponse.json({ user: result[0] });
}