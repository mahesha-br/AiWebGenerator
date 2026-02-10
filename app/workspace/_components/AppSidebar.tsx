import Image from 'next/image'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Button } from '@/components/ui/button'
import Link from 'next/link'


export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="">
        <div className='flex items-center gap-1 mt-0.5 '>
          <Image src={'/logo.svg'} alt='logo' width={40} height={40} />
          <h2 className='font-bold text-xl whitespace-nowrap'>AI Website Generator</h2>
        </div>
        <Link href="/workspace" className='mt-5 w-full'>
          <Button className='w-full'>+ Add New Project</Button>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}