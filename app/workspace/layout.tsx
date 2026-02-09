import React from 'react'
import Header from '../_components/Header';

function WorkspaceLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            {/* You can add a Sidebar here later */}
            <div className='flex flex-col min-h-screen'>
                {/* Reusing the main header for now, or consider a workspace-specific header */}
                {/* <Header />  - If you want the header here. Or maybe workspace has different layout. */}
                {/* Assuming standard layout for now, wrapping children */}
                <main className='flex-1'>
                    {children}
                </main>
            </div>
        </div>
    )
}

export default WorkspaceLayout
