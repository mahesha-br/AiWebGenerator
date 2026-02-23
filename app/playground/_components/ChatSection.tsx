import React from 'react'
import { Messages } from '../[projectId]/page'

type Props={
    messages:Messages[]
}

function ChatSection({messages}:Props) {
    return (
        <div className='w-96 shadow h-[91vh] p-4'>
            Chat Section
        </div>
    )
}

export default ChatSection
