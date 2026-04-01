'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import PlaygroundHeader from '../_components/PlaygroundHeader'
import ChatSection from '../_components/ChatSection'
import WebsiteDesign from '../_components/WebsiteDesign'
import ElementSettingSection from '../_components/ElementSettingSection'
import { useParams, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'

export type Frame = {
  projectId: string,
  frameId: string,
  designCode: string,
  chatMessages: Messages[]
}
export type Messages = {
  role: string,
  content: string,
  loading?: boolean
}


function Playground() {
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get('frameId');
  const [frameDetail, setFrameDetail] = useState<Frame>();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Messages[]>([]);
  const [initialMessages, setInitialMessages] = useState<Messages[]>([]);
  const [generatedCode, setGeneratedCode] = useState<string>("")

  useEffect(() => {
    if (frameId && projectId) {
      GetFrameDetails();
    }
  }, [frameId, projectId]);

  useEffect(() => {
    if (messages.length > 0) {
      SaveMessages();
    }
  }, [messages])

  const SaveMessages = async () => {
    try {
      const result = await axios.put('/api/chats', {
        messages: [...initialMessages, ...messages],
        frameId: frameId
      });
      console.log(result.data);
    } catch (error) {
      console.error("Error saving messages:", error);
    }
  }

  const GetFrameDetails = async () => {
    try {
      const result = await axios.get('/api/frames', {
        params: {
          frameId: frameId,
          projectId: projectId as string
        }
      });
      console.log(result.data);
      setFrameDetail(result.data);

      const designCode = result.data?.designCode;
      if (designCode) {
        let extractedCode = designCode;
        if (designCode.includes("```html")) {
          const startIndex = designCode.indexOf("```html") + 7;
          extractedCode = designCode.slice(startIndex);
          const endIndex = extractedCode.lastIndexOf("```");
          if (endIndex !== -1) {
            extractedCode = extractedCode.slice(0, endIndex);
          }
        }
        setGeneratedCode(extractedCode.trim());
      }

      const chatMessages = result.data?.chatMessages || [];
      if (chatMessages.length === 1) {
        const userMsg = chatMessages[0].content;
        SendMessage(userMsg);
      } else if (chatMessages.length > 1) {
        setInitialMessages(chatMessages);
      }

    } catch (error) {
      console.error("Error fetching frame details:", error);
    }
  }
  const SendMessage = async (userInput: string) => {
    setLoading(true);

    const newUserMessage = { role: 'user', content: userInput };
    const updatedMessages = [...messages, newUserMessage];

    // add user and initial assistant loading message to chat immediately
    setMessages([...updatedMessages, { role: 'assistant', content: '', loading: true }]);

    let finalCode = generatedCode;

    try {
      const result = await fetch('/api/ai-model', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [...initialMessages, ...updatedMessages], // pass full conversation history
          projectId: projectId as string,
        })
      });

      if (!result.ok) {
        const errText = await result.text();
        console.error("Backend error response:", errText);
        throw new Error(`Failed to fetch AI response: ${result.statusText}`);
      }

      const reader = result.body?.getReader();
      const decoder = new TextDecoder();

      let aiResponse = '';

      while (true) {
        //@ts-ignore
        const { done, value } = await reader?.read();

        // If streaming is complete, mark the message as no longer loading
        if (done) {
          setMessages((prev) => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage && lastMessage.role === 'assistant') {
              lastMessage.loading = false;
            }
            return newMessages;
          });
          break;
        }

        const chunk = decoder.decode(value, { stream: true });
        aiResponse += chunk;

        // Update assistant message content in real-time
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage && lastMessage.role === 'assistant') {
            lastMessage.content = aiResponse;
          }
          return newMessages;
        });

        // Try to extract code in real-time if it exists
        if (aiResponse.includes('```html')) {
          const startIndex = aiResponse.indexOf('```html') + 7;
          let currentCode = aiResponse.slice(startIndex);
          const endIndex = currentCode.lastIndexOf('```');
          if (endIndex !== -1) {
            currentCode = currentCode.slice(0, endIndex);
          }
          finalCode = currentCode.trim();
          setGeneratedCode(finalCode);
        } else {
          // If no ```html tag yet, but we are streaming, 
          // we might want to show the raw response or wait.
          // For now, let's keep generatedCode as is or update if it looks like HTML
          if (aiResponse.trim().startsWith('<')) {
            finalCode = aiResponse.trim();
            setGeneratedCode(finalCode);
          }
        }
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => {
        const newMessages = [...prev];
        const lastMessage = newMessages[newMessages.length - 1];
        if (lastMessage && lastMessage.role === 'assistant') {
          lastMessage.content = "Sorry, something went wrong. Please try again.";
          lastMessage.loading = false;
        }
        return newMessages;
      });
    } finally {
      await SaveGeneratedCode(finalCode);
      setLoading(false);
    }
  }

  const SaveGeneratedCode = async (codeToSave?: string) => {
    try {
      const code = codeToSave ?? generatedCode;
      const result = await axios.put('/api/frames', {
        designCode: code,
        frameId: frameId,
        projectId: projectId
      });
      console.log(result.data);
      toast.success('Website is ready!')
    } catch (error) {
      console.error("Failed to save code:", error);
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'hidden',
        background: '#008080',
        fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
      }}
    >
      {/* Win2K Taskbar header */}
      <PlaygroundHeader />

      {/* Desktop content area */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'row',
          overflow: 'hidden',
          padding: 2,
          gap: 0,
        }}
      >
        {/* Chatarea section */}
        <ChatSection messages={messages ?? []} onSend={(input: string) => SendMessage(input)} />

        {/* website design section */}
        <WebsiteDesign generatedCode={generatedCode ? { "index.html": generatedCode } : {}} />
      </div>
    </div>
  )
}

export default Playground
