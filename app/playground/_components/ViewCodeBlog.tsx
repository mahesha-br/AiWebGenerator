import React from 'react'
import SyntaxHighlighter from "react-syntax-highlighter"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Copy } from 'lucide-react'
import { toast } from 'sonner'

function ViewCodeBlog({ children, code }: any) {

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        toast.success('Code Copied!')

    }
    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="min-w-7xl max-h[600px] overflow-auto">
                <DialogHeader>
                    <DialogTitle><div className='flex gap-4 items-center'>Source Code <Button onClick={handleCopy}><Copy /></Button></div></DialogTitle>
                    <DialogDescription className="sr-only">
                        View the source code.
                    </DialogDescription>
                </DialogHeader>
                <div className="max-h-[80vh] overflow-y-auto">
                    <SyntaxHighlighter>
                        {code}

                    </SyntaxHighlighter>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default ViewCodeBlog
