'use client'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { UserButton } from '@clerk/nextjs'
import React from 'react'
import { ModeToggle } from '@/components/ModeToggle'

function AppHeader() {
    return (
        <div className='flex justify-between items-center p-2 shadow-sm'>
            <SidebarTrigger />
            <div className='flex items-center gap-4'>
                <ModeToggle />
                <UserButton />
            </div>
        </div>
    )
}

export default AppHeader
