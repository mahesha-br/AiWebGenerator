import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import db from '@/config/db'

export async function POST(req: NextRequest) {
    const user = await currentUser();
    console.log("API/Users: Received request via currentUser", user?.emailAddresses[0]?.emailAddress);

    if (!user) {
        console.log("API/Users: No user found in session");
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    //if user already exist?
    const userResult = await db.select().from(usersTable)
        //@ts-ignore
        .where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));

    console.log("API/Users: Existing user check result:", userResult);

    //if not insert new user
    if (userResult?.length == 0) {
        console.log("API/Users: Inserting new user...");
        const result = await db.insert(usersTable).values({
            name: user?.fullName ?? 'NA',
            email: user?.primaryEmailAddress?.emailAddress ?? ''
        }).returning({ id: usersTable.id, email: usersTable.email }); // Return inserted data for verification
        console.log("API/Users: Insert result:", result);
    } else {
        console.log("API/Users: User already exists, skipping insert.");
    }

    return NextResponse.json({ user: userResult[0] ?? user })
}