import React from 'react'

type Props = {
    generatedCode: string
}

function WebsiteDesign({ generatedCode }: Props) {
    return (
        <div className='p-5 flex-1 h-[91vh] overflow-hidden'>
            {generatedCode ? (
                <iframe
                    srcDoc={generatedCode}
                    title="Website Design Preview"
                    className="w-full h-full border rounded-lg shadow-sm bg-white"
                />
            ) : (
                <div className="w-full h-full border-2 border-dashed rounded-lg flex items-center justify-center text-gray-400 bg-gray-50">
                    Your website design will appear here...
                </div>
            )}
        </div>
    )
}

export default WebsiteDesign
