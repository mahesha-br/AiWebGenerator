import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

function PlaygroundHeader() {
  return (
    <div>
      <Image src={'/logo.svg'} alt='logo' width={40} height={40}/>
      <Button>Save</Button>
    </div>
  )
}

export default PlaygroundHeader
