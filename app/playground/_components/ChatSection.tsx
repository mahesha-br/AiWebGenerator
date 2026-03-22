import React, { useState } from 'react'
import { Messages } from '../[projectId]/page'
import { Button } from '@/components/ui/button'
import { ArrowUp } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'



type Props = {
    messages: Messages[]
    onSend: any
}

function ChatSection({ messages, onSend }: Props) {
    const [input, setInput] = useState<string>();
    const handleSend = () => {
        if (!input?.trim()) return;
        onSend(input);
        setInput('')
    }
    return (
        <div className='w-full md:w-96 shadow h-[50vh] md:h-[91vh] p-4 flex flex-col md:shrink-0'>
            {/* Message Section */}
            <div className='flex-1 overflow-y-auto p-4 space-y-3 flex flex-col'>
                {messages?.length == 0 ?
                    (
                        <p className='text-gray-400 text-center'>No Messages Yet</p>
                    ) : (
                        messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role == 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`p-2 rounded-lg max-w-[80%] text-sm break-words ${msg.role == 'user' ?
                                    "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900" : "bg-gray-200 text-black dark:bg-gray-800 dark:text-white"
                                    }`}>
                                    {msg.role === 'user' ? (
                                        <div className="whitespace-pre-wrap">{msg.content}</div>
                                    ) : (
                                        <div className="whitespace-pre-wrap">
                                            {msg.loading && msg.content === '' ? (
                                                <div className="flex items-center gap-2 p-1">
                                                    <Spinner className="text-gray-400" />
                                                    <span className="text-gray-400 animate-pulse">Thinking...</span>
                                                </div>
                                            ) : msg.content.includes('```html') ? (
                                                <div className="flex flex-col gap-2">
                                                    {msg.content.split('```html')[0]}
                                                    <div className="bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 p-2 text-sm rounded-md border border-blue-100 dark:border-blue-800/50 flex flex-col gap-1 font-medium mt-1">
                                                        {!msg.loading ? (
                                                            <span>✨ your code is ready</span>
                                                        ) : (
                                                            <div className="flex items-center gap-2">
                                                                <Spinner className="text-blue-600 dark:text-blue-400" />
                                                                <span>Generating code...</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ) : (
                                                msg.content
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))

                    )}

            </div>

            {/* Footer input section */}
            <div className='p-3 border-t flex items-center gap-2'>
                <textarea value={input}
                    className='flex-1 resize-none border rounded-lg px-3 py-2 focus:outline-none focus:ring-2' placeholder='Describe your website design idea'
                    onChange={(event) => setInput(event.target.value)}
                />
                <Button onClick={handleSend}> <ArrowUp /> </Button>

            </div>

        </div>
    )
}

export default ChatSection
