'use client'
import Image from 'next/image'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React, { useContext, useEffect, useState } from 'react'
import { UserDetailContext } from '@/app/context/UserDetailContext'
import { Progress } from '@/components/ui/progress'
import { UserButton } from '@clerk/nextjs'
import axios from 'axios'
import { Skeleton } from '@/components/ui/skeleton'


export function AppSidebar() {
  const [projectList, setProjectList] = useState([]);
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GetProjectList();
  }, [])

  const GetProjectList = async () => {
    setLoading(true);
    const result = await axios.get('/api/get-all-projects');
    console.log(result.data);
    setProjectList(result.data);
    setLoading(false);
  }
  return (
    <Sidebar className="bg-gray-50 dark:bg-gray-900 border-r">
      <SidebarHeader className="p-4">
        <div className='flex items-center gap-2 mt-0.5'>
          <Image src={'/logo.svg'} alt='logo' width={40} height={40} className="shrink-0" />
          <h2 className='font-bold text-lg leading-tight line-clamp-2'>AI Website Generator</h2>
        </div>
        <Link href="/workspace" className='mt-5 w-full'>
          <Button className='w-full'>+ Add New Project</Button>
        </Link>
      </SidebarHeader>

      <SidebarContent className='p-2'>
        <SidebarGroup >
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          {!loading && projectList.length == 0 &&
            <h2 className='text-sm px-2 text-gray-500'>No Project Found</h2>
          }
          <div className="mt-2">
            {(!loading && projectList.length > 0) ? projectList.map((project: any, index) => (
              <Link href={`/playground/${project.projectId}?frameId=${project.frameId}`} key={index} className='block my-2 text-sm font-medium hover:bg-secondary p-2.5 rounded-lg cursor-pointer transition-all'>
                <h2 className='line-clamp-1'>{project.chats?.[0]?.chatMessage?.[0]?.content || "Untitled Project"}</h2>
              </Link>
            )) :
              [1, 2, 3, 4, 5].map((_, index) => (
                <Skeleton key={index} className='w-full h-10 rounded-lg my-2' />
              ))}
          </div>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className='p-2'>
        <div className='p-3 border rounded-xl space-y-3 bg-secondary'>
          <h2 className='flex justify-between items-center'>Remaining Credits <span className='font-bold'>{userDetail?.Credits}</span></h2>
          <Progress value={33} />
          <Button className='w-full'>Upgrade to Unlimited</Button>
        </div>
        <div className='flex items-center gap-2'>
          <UserButton />
          <Button variant={"ghost"}>Settings</Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}