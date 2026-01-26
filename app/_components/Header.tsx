import React from 'react'
import Image from 'next/image'

function Header() {
  return (
    <div>
      <Image src={'/logo.svg'} alt='logo' width={35} height={35}/>
    </div>
  )
}

export default Header
