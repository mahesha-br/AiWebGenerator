import { Button } from '@/components/ui/button'
import { Code2Icon, Download, Monitor, SquareArrowOutUpRight, TabletSmartphone } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import ViewCodeBlog from './ViewCodeBlog';

interface WebPageToolsProps {
    selectedScreenSize?: string;
    setSelectedScreenSize?: (size: string) => void;
    generatedCode?: Record<string, string>;
}

const WebPageTools = ({ selectedScreenSize, setSelectedScreenSize, generatedCode }: WebPageToolsProps) => {

    const [finalCode, setFinalCode] = useState<string>();

    useEffect(() => {
        if (!generatedCode) return;
        const codeString = generatedCode["index.html"] || Object.values(generatedCode)[0] || '';

        const cleanCode = codeString
            .replace(/```html\n?/g, '')
            .replace(/```\n?/g, '');

        setFinalCode(cleanCode)

    }, [generatedCode])

    const ViewInNewTab = () => {
        if (!finalCode) return;

        const blob = new Blob([finalCode || ''], { type: 'text/html' });
        const url = URL.createObjectURL(blob);

        window.open(url, "_blank");
    }

    const downloadCode = () => {
        if (!finalCode) return;
        const blob = new Blob([finalCode], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = "index.html";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url)
    }

    return (
        <div className='w-full shrink-0 flex flex-wrap gap-4 items-center justify-center sm:justify-between px-4 sm:px-6 py-4 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 transition-all z-10'>
            <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex gap-2">
                <Button variant={'ghost'}
                    className={selectedScreenSize === 'web' ? 'border border-primary bg-primary/10 text-primary' : 'text-gray-500'}
                    onClick={() => setSelectedScreenSize?.('web')}><Monitor /></Button>
                <Button variant={'ghost'}
                    className={selectedScreenSize === 'mobile' ? 'border border-primary bg-primary/10 text-primary' : 'text-gray-500'}
                    onClick={() => setSelectedScreenSize?.('mobile')}><TabletSmartphone /></Button>
            </div>

            <div className='flex gap-2 flex-wrap justify-center'>
                <Button variant={'outline'} onClick={() => ViewInNewTab()}>view <SquareArrowOutUpRight /></Button>
                <ViewCodeBlog code={finalCode}>
                    <Button>Code <Code2Icon /></Button>
                </ViewCodeBlog>
                <Button onClick={downloadCode}>Download <Download /></Button>
            </div>
        </div>
    )
}

export default WebPageTools
