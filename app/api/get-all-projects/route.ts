import db from "@/config/db";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";


import { desc, eq, inArray } from "drizzle-orm";
import { chatTable, frameTable, projectTable } from "@/config/schema";
export async function GET(req: NextRequest) {
    const user = await currentUser();
    // Get the project

    //@ts-ignore
    const projects = await db.select().from(projectTable)
        //@ts-ignore
        .where(eq(projectTable.createdBy, user?.primaryEmailAddress?.emailAddress))
        .orderBy(desc(projectTable.id));

    const projectIds = projects.map(p => p.projectId).filter(Boolean) as string[];

    let results: {
        projectId: string;
        frameId: string;
        chats: { id: number; chatMessage: any; createdBy: string; createdOn: Date }[];
    }[] = [];

    if (projectIds.length > 0) {
        const allFrames = await db
            .select({ frameId: frameTable.frameId, projectId: frameTable.projectId })
            .from(frameTable)
            //@ts-ignore
            .where(inArray(frameTable.projectId, projectIds));

        const frameIds = allFrames.map((f: any) => f.frameId).filter(Boolean) as string[];

        let allChats: any[] = [];
        if (frameIds.length > 0) {
            allChats = await db
                .select()
                .from(chatTable)
                .where(inArray(chatTable.frameId, frameIds));
        }

        for (const project of projects) {
            const projectFrames = allFrames.filter(f => f.projectId === project.projectId);
            for (const frame of projectFrames) {
                results.push({
                    projectId: project.projectId ?? '',
                    frameId: frame.frameId ?? '',
                    chats: allChats.filter((c) => c.frameId === frame.frameId),
                });
            }
        }
    }

    return NextResponse.json(results);
}
