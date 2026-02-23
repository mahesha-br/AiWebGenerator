import React from 'react'
import { Messages } from '../[projectId]/page'

type Props={
    messages:Messages[]
}

function ChatSection({messages}:Props) {
    return (
        <div className='w-96 shadow h-[91vh] p-4'>
            {/* Message Section */}
            <div className='flex-1 overflow-y-auto p-4 space-y-3 flex flex-col'>
                {messages?.length==0?
                (
                    <p className='text-gray-400 text-center'>No Messages Yet</p>
                ):(
                    messages.map((msg,index)=>(
                        <div key={index} className={`flex ${msg.role=='user'?'justify-end':'justify-start'}`}>
                            <div className={`p-2 rounded-lg max-w-[80%] ${msg.role=='user'?
                                "bg-gray-900 text-white":"bg-emerald-500 text-black"
                            }`}>
                                {msg.content}
                            </div>

                        </div>
                    ))

                )}

            </div>

            {/* Footer input section */}

        </div>
    )
}

export default ChatSection
