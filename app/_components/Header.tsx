'use client'
import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { SignInButton, UserButton, useUser } from '@clerk/nextjs'
import { ModeToggle } from '@/components/ModeToggle'

const MenuOptions = [{
  name: 'Pricing',
  path: '/pricing'
},
{
  name: 'Contact us',
  payh: '/contact-us'
}
]

function Header() {
  const { user, isSignedIn } = useUser();
  console.log(user);
  return (
    <div className='flex items-center justify-between p-4 shadow'>
      <div className='flex gap-2 items-center'>
        <Image src={'/logo.svg'} alt='logo' width={35} height={35} />
        <h2 className='font-bold text-xl'>AI Website generator</h2>
      </div>

      <div className='hidden md:flex gap-3'>
        {MenuOptions.map((menu, index) => (
          <Button variant={'ghost'} key={index}>{menu.name}</Button>
        ))}
      </div>
      <div>
        {isSignedIn ? (
          <div className='flex gap-2 items-center'>
            <ModeToggle />
            <Button variant={'outline'} onClick={() => window.location.href = '/workspace'}>Workspace</Button>
            <UserButton />
          </div>
        ) : (
          <div className='flex gap-2 items-center'>
            <ModeToggle />
            <SignInButton mode='modal' forceRedirectUrl={'/workspace'}>
              <Button>Get Started <ArrowRight /></Button>
            </SignInButton>
          </div>
        )}
      </div>
    </div>
  )
}

export default Header
