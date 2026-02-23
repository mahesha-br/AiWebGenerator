'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import PlaygroundHeader from '../_components/PlaygroundHeader'
import ChatSection from '../_components/ChatSection'
import WebsiteDesign from '../_components/WebsiteDesign'
import ElementSettingSection from '../_components/ElementSettingSection'
import { useParams, useSearchParams } from 'next/navigation'

export type Frame = {
  projectId: string,
  frameId: string,
  designCode: string,
  chatMessages: Messages[]
}
export type Messages = {
  role: string,
  content: string
}


function Playground() {
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get('frameId');
  const [frameDetail, setFrameDetail] = useState<Frame>();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Messages[]>([]);
  const [generatedCode, setGeneratedCode] = useState<string>("")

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
      setFrameDetail(result.data)

    } catch (error) {
      console.error("Error fetching frame details:", error);
    }
  }
  const SendMessage = async (userInput: string) => {
    setLoading(true);

    //add user messages to chat
    setMessages((prev: any) => [
      ...prev,
      { role: 'user', content: userInput }
    ])
    const result = await fetch('/api/ai-model', {
      method: 'POST',
      body: JSON.stringify({
        messages: [{ role: "user", content: userInput }]//pass prompt
      })
    });
    const reader = result.body?.getReader();
    const decoder = new TextDecoder();

    let aiResponse = '';
    let isCode = false;

    while (true) {
      //@ts-ignore
      const { done, value } = await reader?.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      aiResponse += chunk;
      console.log("Stream chunk:", chunk);
    }

    console.log("Final AI Response:", aiResponse);

    // Process the final response
    const hasHtmlBlock = aiResponse.includes('```html');

    if (hasHtmlBlock) {
      // Extract everything between ```html and ```
      const startIndex = aiResponse.indexOf('```html') + 7;
      let extractedCode = aiResponse.slice(startIndex);

      const endIndex = extractedCode.lastIndexOf('```');
      if (endIndex !== -1) {
        extractedCode = extractedCode.slice(0, endIndex);
      }

      // Update states
      setGeneratedCode(extractedCode.trim());
      setMessages((prev: any) => [
        ...prev,
        { role: 'assistant', content: 'your code is ready!' }
      ]);
    } else {
      setMessages((prev: any) => [
        ...prev,
        { role: 'assistant', content: aiResponse }
      ]);
    }

    setLoading(false);
  }

  return (
    <div>
      <PlaygroundHeader />
      <div className='flex'>
        {/* Chatarea section */}
        <ChatSection messages={messages ?? []} onSend={(input: string) => SendMessage(input)} />

        {/* website design section */}
        <WebsiteDesign />
        {/* setting section */}
        {/* <ElementSettingSection/> */}
      </div>
    </div>
  )
}

export default Playground
