'use client'
import React, { useState, useEffect, useRef, useContext } from 'react'
import { Sandpack } from "@codesandbox/sandpack-react";
import WebPageTools from './WebPageTools';
import ElementSettingSection from './ElementSettingSection';
import ImageSettingSection from './ImageSettingsSection';
import { OnSaveContext } from '@/app/context/OnSaveContext';
import axios from 'axios';
import { toast } from 'sonner';
import { useParams, useSearchParams } from 'next/navigation';

type Props = {
    generatedCode: Record<string, string>
}

function WebsiteDesign({ generatedCode }: Props) {
    const [isMobile, setIsMobile] = useState(false);
    const [selectedScreenSize, setSelectedScreenSize] = useState('web');
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [selectedElement, setSelectedElement] = useState<HTMLElement | null>();
    const { onSaveData, setOnSaveData } = useContext(OnSaveContext)

    const { projectId } = useParams();
    const params = useSearchParams();
    const frameId = params.get('frameId');


    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (!iframeRef.current) return;
        const doc = iframeRef.current.contentDocument;
        if (!doc) return;

        const HTML_CODE = generatedCode["index.html"];
        if (!HTML_CODE) return;

        doc.open();
        doc.write(HTML_CODE);
        doc.close();

        let hoverEl: HTMLElement | null = null;
        let selectedEl: HTMLElement | null = null;

        const handleMouseOver = (e: MouseEvent) => {
            if (selectedEl) return;
            const target = e.target as HTMLElement;
            if (hoverEl && hoverEl !== target) {
                hoverEl.style.outline = "";
            }
            hoverEl = target;
            hoverEl.style.outline = "2px dotted blue";
        };

        const handleMouseOut = (e: MouseEvent) => {
            if (selectedEl) return;
            if (hoverEl) {
                hoverEl.style.outline = "";
                hoverEl = null;
            }
        };

        const handleBlur = () => {
            if (selectedEl) {
                console.log("final edited element:", selectedEl.outerHTML);
            }
        };

        const handleClick = (e: MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            const target = e.target as HTMLElement;

            if (selectedEl && selectedEl !== target) {
                selectedEl.style.outline = "";
                selectedEl.removeAttribute("contenteditable");
                selectedEl.removeEventListener("blur", handleBlur);
            }
            selectedEl = target;
            selectedEl.style.outline = "2px solid red";
            selectedEl.setAttribute("contenteditable", "true");
            selectedEl.focus();
            selectedEl.addEventListener("blur", handleBlur);
            console.log("Selected element:", selectedEl);
            setSelectedElement(selectedEl);
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && selectedEl) {
                selectedEl.removeAttribute("contenteditable");
                selectedEl.style.outline = "";
                selectedEl.removeEventListener("blur", handleBlur);
                selectedEl = null;
            }
        };

        if (doc.body) {
            doc.body.addEventListener("mouseover", handleMouseOver);
            doc.body.addEventListener("mouseout", handleMouseOut);
            doc.body.addEventListener("click", handleClick);
        }
        doc.addEventListener("keydown", handleKeyDown);

        // cleanup on unmount or re-render
        return () => {
            if (doc.body) {
                doc.body.removeEventListener("mouseover", handleMouseOver);
                doc.body.removeEventListener("mouseout", handleMouseOut);
                doc.body.removeEventListener("click", handleClick);
            }
            doc.removeEventListener("keydown", handleKeyDown);
        };
    }, [generatedCode]);

    const hasFiles = Object.keys(generatedCode).length > 0;

    // Default config for Sandpack to include Tailwind CSS
    const customSetup = {
        dependencies: {
            "lucide-react": "latest",
            "date-fns": "latest",
            "clsx": "latest",
            "tailwind-merge": "latest"
        }
    };
    useEffect(() => {
        onSaveData && onSaveCode();

    }, [onSaveData]);

    const onSaveCode = async () => {
        if (iframeRef.current) {
            try {
                const iframeDoc = iframeRef.current.contentDocument ||
                    iframeRef.current.contentWindow?.document;
                if (iframeDoc) {
                    const cloneDoc = iframeDoc.documentElement.cloneNode(true) as HTMLElement
                    //Remove all outlines
                    const AllEls = cloneDoc.querySelectorAll<HTMLElement>('*');
                    AllEls.forEach(async el => {
                        el.style.outline = '';
                        el.style.cursor = '';
                        const html = cloneDoc.outerHTML;


                        const result = await axios.put('/api/frames', {
                            designCode: html,
                            frameId: frameId,
                            projectId: projectId
                        });
                        //console.log(result.data);
                        toast.success('Saved!')

                    })
                    const html = cloneDoc.outerHTML;
                    console.log("html to save", html)
                }
            } catch (err) {
                console.log(err);

            }
        }

    }


    return (
        <div className='flex flex-col lg:flex-row gap-2 w-full'>
            <div className={`w-full flex flex-col gap-4 p-2 md:p-4 flex-1 h-[50vh] md:h-[91vh] relative`}>
                <div className={`${selectedScreenSize === 'web' ? 'max-w-full' : 'max-w-[400px]'} w-full flex-1 min-h-0 relative transition-all duration-300`}>
                    {hasFiles ? (
                        <div className="w-full h-full border rounded-xl shadow-sm overflow-hidden bg-white dark:bg-black">
                            {Object.keys(generatedCode).length === 1 && generatedCode["index.html"] ? (
                                <iframe
                                    ref={iframeRef}
                                    title="Website Design Preview"
                                    className="w-full h-full"
                                />
                            ) : (
                                <Sandpack
                                    template="react"
                                    theme="auto"
                                    files={generatedCode}
                                    customSetup={customSetup}
                                    options={{
                                        showNavigator: true,
                                        showTabs: true,
                                        editorHeight: isMobile ? "40vh" : "80vh",
                                        editorWidthPercentage: 40,
                                        externalResources: ["https://cdn.tailwindcss.com"]
                                    }}
                                />
                            )}
                        </div>
                    ) : (
                        <div className="w-full h-full border rounded-xl shadow-sm flex items-center justify-center text-gray-500 dark:text-gray-400 bg-white dark:bg-black">
                            <span>Your Design Is Generating Soon...</span>
                        </div>
                    )}
                </div>
                <WebPageTools selectedScreenSize={selectedScreenSize}
                    setSelectedScreenSize={(v: string) => setSelectedScreenSize(v)}
                    generatedCode={generatedCode} />
            </div>
            {/* setting section */}
            {/* @ts-ignore */}
            {/* <ElementSettingSection selectedEl={selectedElement} clearSelection={() => setSelectedElement(null)} /> */}
            {selectedElement?.tagName == 'IMG' ?
                // @ts-ignore
                <ImageSettingSection selectedEl={selectedElement} /> :
                selectedElement ? <ElementSettingSection selectedEl={selectedElement} clearSelection={() => setSelectedElement(null)} /> : null}
        </div>
    )
}

export default WebsiteDesign
