'use client'

import { Button } from '@/components/ui/button'
import { SignInButton, useUser } from '@clerk/nextjs'
import axios from 'axios'
import { ArrowUp, HomeIcon, ImagePlus, Key, LayoutDashboard, User } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { toast } from 'sonner'
import { v4 as uuidv4 } from 'uuid';

const suggestions = [
  {
    label: 'Dashboard',
    prompt: 'Create an analytics dashboard to track customers and revenue data for aSaaS .',
    icon: LayoutDashboard
  },
  {
    label: 'SignUP From',
    prompt: 'Create a modern sign up form with email/password fields,Google and Github login option,and terms Checkbox .',
    icon: Key
  },
  {
    label: 'Hero',
    prompt: 'Create a modern header and centerd hero section for a productivity SaaS.include a badge for announcement,a title with a subtle with a subtle gradient effect subtitle,CTA,small social proof and an image .',
    icon: HomeIcon
  },
  {
    label: 'User Profile Card',
    prompt: 'Create a modern user profile card component for a social media website .',
    icon: User
  }

]



function Hero() {
  const { isSignedIn } = useUser();
  const [userInput, setUserInput] = useState<string>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);


  const CreateNewProject = async () => {
    setLoading(true);
    const projectId = uuidv4();
    const frameId = gradientRandomFrameNumber();
    const messages = [
      {
        role: 'user',
        content: userInput
      }
    ]
    try {
      const result = await axios.post('/api/projects', {
        projectId: projectId,
        frameId: frameId,
        messages: messages

      });
      console.log(result.data);
      toast.success("Project Created Successfully");

      //Navigate to playGround
      router.push(`/playground/${projectId}?frameId=${frameId}`)
      setLoading(false);

    } catch (error) {
      toast.error("Internal Server Error");
      console.log(error);
      setLoading(false);
    }
  }

  return (
    <div className='flex flex-col items-center h-[80vh] justify-center px-4 md:px-0 text-center'>
      {/* Header & description */}
      <h2 className='font-black text-4xl md:text-6xl'> What should we Design</h2>
      <p className='mt-2 text-lg md:text-xl text-gray-500'>Generate, Edit and explore design with AI,export code as well</p>

      {/* input box */}
      <div className='w-full max-w-2xl p-5 border mt-5 rounded-2xl'>
        <textarea placeholder='Describe your page design'
          value={userInput}
          onChange={(event) => setUserInput(event.target.value)}
          className='w-full h-24 focus:outline-none focus:ring-0 resize-none' />

        <div className='flex justify-between items-center'>
          <Button variant={'ghost'} ><ImagePlus /></Button>
          <Button disabled={!userInput || loading} onClick={CreateNewProject}>
            {loading ? <Spinner /> : <ArrowUp />}
          </Button>
        </div>
      </div>



      {/* suggestion  list */}
      <div className='mt-4 flex flex-wrap gap-3 justify-center'>
        {suggestions.map((suggestion, index) => (
          <Button key={index} variant={'outline'}
            onClick={() => setUserInput(suggestion.prompt)}
          >
            <suggestion.icon />
            {suggestion.label}</Button>
        ))}
      </div>
    </div>
  )
}

export default Hero


const gradientRandomFrameNumber = () => {
  const num = Math.floor(Math.random() * 10000)
  return num;
}
