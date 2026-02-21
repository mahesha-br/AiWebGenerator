"use client"
import React from 'react'
import axios from 'axios'
import PlaygroundHeader from '../_components/PlaygroundHeader'
import ChatSection from '../_components/ChatSection'
import WebsiteDesign from '../_components/WebsiteDesign'
import ElementSettingSection from '../_components/ElementSettingSection'
import { useParams, useSearchParams } from 'next/navigation'
function Playground() {
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get('frameId');

  const GetFrameDetails = async () => {
    const result = await axios.get(`/api/frames?frameId=${frameId}&projectId=${projectId}`);
  }

  return (
    <div>
      <PlaygroundHeader />
      <div className='flex'>
        {/* Chatarea section */}
        <ChatSection />

        {/* website design section */}
        <WebsiteDesign />
        {/* setting section */}
        {/* <ElementSettingSection/> */}
      </div>
    </div>
  )
}

export default Playground
