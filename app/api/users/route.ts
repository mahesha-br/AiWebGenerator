import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { AwardIcon, User2Icon } from "lucide-react";
import { NextRequest, NextResponse } from "next/server";
import db from '@/config/db'

export async function POST(req:NextRequest) {
    const user=await currentUser()

    //if user already exist?
    const userResult=await db.select().from(usersTable)
   //@ts-ignore
    .where(eq(usersTable.email,user?.primaryEmailAddress?.emailAddress))

    //if not insert new user

    if(userResult?.length==0)
    {
        const result=await db.insert(usersTable).values({
            name:user?.fullName??'NA',
            email:user?.primaryEmailAddress?.emailAddress??''
        })
    }


    return NextResponse.json({user})
}