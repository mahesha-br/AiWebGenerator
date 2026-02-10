import React from 'react'
import Header from '../_components/Header';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from './_components/AppSidebar';


function WorkspaceLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <div>{children}</div>
        </SidebarProvider>
    )
}

export default WorkspaceLayout
