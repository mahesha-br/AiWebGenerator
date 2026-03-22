'use client'
import React, { useState, useEffect } from 'react'
import { Sandpack } from "@codesandbox/sandpack-react";
import WebPageTools from './WebPageTools';

type Props = {
    generatedCode: Record<string, string>
}

function WebsiteDesign({ generatedCode }: Props) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const hasFiles = Object.keys(generatedCode).length > 0;

    // Default config for Sandpack to include Tailwind CSS
    const customSetup = {
        dependencies: {
            "lucide-react": "latest",
            "date-fns": "latest",
            "clsx": "latest",
            "tailwind-merge": "latest"
        }
    };

    return (
        <div className='flex flex-col gap-3 p-2 md:p-5 flex-1 h-[50vh] md:h-[91vh] overflow-hidden rounded-xl border-2 bg-gray-50 dark:bg-black w-full'>
            <div className='flex-1 w-full min-h-0 relative'>
            {hasFiles ? (
                <div className="w-full h-full border rounded-lg shadow-sm overflow-hidden bg-white dark:bg-black">
                    {Object.keys(generatedCode).length === 1 && generatedCode["index.html"] ? (
                        <iframe
                            srcDoc={generatedCode["index.html"]}
                            title="Website Design Preview"
                            className="w-full h-full"
                        />
                    ) : (
                        <Sandpack
                            template="react"
                            theme="auto"
                            files={generatedCode}
                            customSetup={customSetup}
                            options={{
                                showNavigator: true,
                                showTabs: true,
                                editorHeight: isMobile ? "40vh" : "80vh",
                                editorWidthPercentage: 40,
                                externalResources: ["https://cdn.tailwindcss.com"]
                            }}
                        />
                    )}
                </div>
            ) : (
                <div className="w-full h-full border-none rounded-lg flex items-center justify-center text-black dark:text-white bg-gray-50 dark:bg-black">
                    Your Design Is Generating Soon...

                </div>
            )}
            </div>
            <WebPageTools />
        </div>
    )
}

export default WebsiteDesign
