'use client'
import React, { useState, useEffect } from 'react'
import { Sandpack } from "@codesandbox/sandpack-react";
import WebPageTools from './WebPageTools';

type Props = {
    generatedCode: Record<string, string>
}

function WebsiteDesign({ generatedCode }: Props) {
    const [isMobile, setIsMobile] = useState(false);

    const [selectedScreenSize, setSelectedScreenSize] = useState('web');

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
        <div className={`w-full flex flex-col gap-4 p-2 md:p-4 flex-1 h-[50vh] md:h-[91vh] relative`}>
            <div className={`${selectedScreenSize === 'web' ? 'max-w-full' : 'max-w-[400px]'} w-full flex-1 min-h-0 relative transition-all duration-300`}>
                {hasFiles ? (
                    <div className="w-full h-full border rounded-xl shadow-sm overflow-hidden bg-white dark:bg-black">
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
                    <div className="w-full h-full border rounded-xl shadow-sm flex items-center justify-center text-gray-500 dark:text-gray-400 bg-white dark:bg-black">
                        Your Design Is Generating Soon...

                    </div>
                )}
            </div>
            <WebPageTools selectedScreenSize={selectedScreenSize}
                setSelectedScreenSize={(v: string) => setSelectedScreenSize(v)}
                generatedCode={generatedCode} />
        </div>
    )
}

export default WebsiteDesign
