import React from 'react'
import { Sandpack } from "@codesandbox/sandpack-react";

type Props = {
    generatedCode: Record<string, string>
}

function WebsiteDesign({ generatedCode }: Props) {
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
        <div className='p-5 flex-1 h-[91vh] overflow-hidden bg-gray-50 dark:bg-black'>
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
                                editorHeight: "80vh",
                                editorWidthPercentage: 40,
                                externalResources: ["https://cdn.tailwindcss.com"]
                            }}
                        />
                    )}
                </div>
            ) : (
                <div className="w-full h-full border-none rounded-lg flex items-center justify-center text-black dark:text-white bg-gray-50 dark:bg-black">
                    Your website design will appear here...
                </div>
            )}
        </div>
    )
}

export default WebsiteDesign
