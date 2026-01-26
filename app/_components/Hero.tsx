import { Button } from '@/components/ui/button'
import { ArrowUp, ImagePlus, Key, LayoutDashboard } from 'lucide-react'
import React from 'react'

const suggestion=[
    {
        label:'Dashboard',
        prompt:'Create an analytics dashboard to track customers and revenue data for aSaaS',
        icon:LayoutDashboard
    },
    {
        label:'SignUP From',
        prompt:'Create a modern sign up form with email/password fields,Google and Github login option,and terms Checkboxg ',
        icon:Key
    }
]

function Hero() {
  return (
    <div className='flex flex-col items-center h-[80vh] justify-center'>
      {/* Header & description */}
     <h2 className='font-black text-6xl'> What should we Design</h2>
     <p className='mt-2 text-xl text-gray-500'>Generate, Edit and explore design with AI,export code as well</p>

      {/* input box */}
      <div className='w-full max-w-xl p-5 border mt-5 rounded-2xl'>
        <textarea placeholder='Describe your page design'
        className='w-full h-24 focus:outline-none focus:ring-0 resize-none'/>

        <div className='flex justify-between items-center'>
        <Button variant={'ghost'} ><ImagePlus/></Button>
        <Button><ArrowUp/></Button>
      </div>
      </div>
      


      {/* suggestion  list */}
    </div>
  )
}

export default Hero
