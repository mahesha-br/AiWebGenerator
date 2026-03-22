import db from "@/config/db";
import { chatTable, frameTable } from "@/config/schema";
import { and, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const frameId = searchParams.get('frameId');
        const projectId = searchParams.get('projectId');

        if (!frameId || !projectId) {
            return NextResponse.json({ error: "Missing frameId or projectId" }, { status: 400 });
        }

        const frameResult = await db.select().from(frameTable)
            //@ts-ignore
            .where(eq(frameTable.frameId, frameId));

        if (!frameResult || frameResult.length === 0) {
            return NextResponse.json({ error: "Frame not found" }, { status: 404 });
        }

        //@ts-ignore
        const chatResult = await db.select().from(chatTable).where(eq(chatTable.frameId, frameId));

        const finalResult = {
            ...frameResult[0],
            chatMessages: chatResult.length > 0 ? chatResult[0].chatMessage : []
        }
        return NextResponse.json(finalResult);
    } catch (error) {
        console.error("Error in frames GET API:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(req: NextRequest) {
    try {
        const { designCode, frameId, projectId } = await req.json();

        const result = await db.update(frameTable).set({
            designCode: designCode
        }).where(and(eq(frameTable.frameId, frameId), eq(frameTable.projectId, projectId)));

        return NextResponse.json({ result: 'Updated!' });
    } catch (error) {
        console.error("PUT /api/frames Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}