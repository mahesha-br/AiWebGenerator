import { OnSaveContext } from '@/app/context/OnSaveContext'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React, { useContext } from 'react'

function PlaygroundHeader() {
  const { onSaveData, setOnSaveData } = useContext(OnSaveContext)
  return (
    <div className='flex justify-between items-center p-4 shadow'>
      <Image src={'/logo.svg'} alt='logo' width={40} height={40} />
      <Button onClick={() => setOnSaveData(Date.now())}>Save</Button>
    </div>
  )
}

export default PlaygroundHeader
