import db from "@/config/db";
import { projectTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest } from "next/server";

export async function POST(req:NextRequest){
    const {projectId,frameId,messages}=await req.json();
    const user=await currentUser();

    //create project
    const projectResult=await db.insert(projectTable).values({
        projectId:projectId,
        createdBy:user?.primaryEmailAddress?.emailAddress
    })
    


    //create Frame


    //save user message


}