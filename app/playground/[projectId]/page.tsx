'use client'
import { useEffect } from 'react'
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

  useEffect(() => {
    if (frameId && projectId) {
      GetFrameDetails();
    }
  }, [frameId, projectId])

  const GetFrameDetails = async () => {
    try {
      const result = await axios.get('/api/frames', {
        params: {
          frameId: frameId,
          projectId: projectId as string
        }
      });
      console.log(result.data);
    } catch (error) {
      console.error("Error fetching frame details:", error);
    }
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
