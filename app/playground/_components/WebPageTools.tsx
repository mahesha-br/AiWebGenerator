import { Button } from '@/components/ui/button'
import { Monitor, SquareArrowOutUpRight, TabletSmartphone } from 'lucide-react'
import React from 'react'

interface WebPageToolsProps {
    selectedScreenSize?: string;
    setSelectedScreenSize?: (size: string) => void;
    generatedCode?: Record<string, string>;
}

const WebPageTools = ({ selectedScreenSize, setSelectedScreenSize, generatedCode }: WebPageToolsProps) => {

    const ViewInNewTab = () => {
        if (!generatedCode) return;

        // generatedCode is a Record<string, string> (mapping filenames to code). Get the main file's content.
        const codeString = generatedCode["index.html"] || Object.values(generatedCode)[0] || '';

        const cleanCode = codeString
            .replaceAll('```html', '')
            .replace('```', '')
            .replace('html', '')

        const blob = new Blob([cleanCode], { type: 'text/html' });
        const url = URL.createObjectURL(blob);

        window.open(url, "_blank");
    }

    return (
        <div className='w-full shrink-0 flex items-center justify-between px-6 py-4 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 transition-all z-10'>
            <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex gap-2">
                <Button variant={'ghost'}
                    className={selectedScreenSize === 'web' ? 'border border-primary bg-primary/10 text-primary' : 'text-gray-500'}
                    onClick={() => setSelectedScreenSize?.('web')}><Monitor /></Button>
                <Button variant={'ghost'}
                    className={selectedScreenSize === 'mobile' ? 'border border-primary bg-primary/10 text-primary' : 'text-gray-500'}
                    onClick={() => setSelectedScreenSize?.('mobile')}><TabletSmartphone /></Button>
            </div>

            <div>
                <Button variant={'outline'} onClick={() => ViewInNewTab()}>view <SquareArrowOutUpRight /></Button>
            </div>

        </div>
    )
}

export default WebPageTools
