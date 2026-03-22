import { Button } from '@/components/ui/button'
import { Monitor, TabletSmartphone } from 'lucide-react'
import React from 'react'

const WebPageTools = () => {
    return (
        <div className='w-full shrink-0 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 transition-all z-10'>
            <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex gap-2">
                <Button variant={'ghost'}><Monitor /></Button>
                <Button variant={'ghost'}><TabletSmartphone /></Button>
            </div>

        </div>
    )
}

export default WebPageTools
