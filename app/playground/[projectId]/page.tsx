import React from 'react'
import PlaygroundHeader from '../_components/PlaygroundHeader'
import ChatSection from '../_components/ChatSection'
import WebsiteDesign from '../_components/WebsiteDesign'
function Playground() {
  return (
    <div>
      <PlaygroundHeader />
      <div className='flex'>
        {/* Chatarea section */}
        <ChatSection />

        {/* website design section */}
        <WebsiteDesign />
        {/* setting section */}
      </div>
    </div>
  )
}

export default Playground
