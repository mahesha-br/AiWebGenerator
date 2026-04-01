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
                    AllEls.forEach(el => {
                        el.style.outline = '';
                        el.style.cursor = '';
                    });

                    const html = cloneDoc.outerHTML;

                    const result = await axios.put('/api/frames', {
                        designCode: html,
                        frameId: frameId,
                        projectId: projectId
                    });
                    toast.success('Saved!');
                    console.log("html to save", html)
                }
            } catch (err) {
                console.log(err);

            }
        }

    }


    return (
        <div className='flex flex-col lg:flex-row w-full' style={{ flex: 1 }}>
            {/* Main window chrome */}
            <div
                className="win-window flex flex-col"
                style={{
                    flex: 1,
                    margin: 4,
                    height: 'calc(100vh - 34px)',
                    fontFamily: 'Tahoma, MS Sans Serif, Arial, sans-serif',
                    fontSize: 11,
                    minWidth: 0,
                }}
            >
                {/* Title bar */}
                <div className="win-titlebar" style={{ flexShrink: 0 }}>
                    <span style={{ fontSize: 12 }}>🌐</span>
                    <span>Website Design Preview</span>
                    <div style={{ flex: 1 }} />
                    <button
                        className="win-btn"
                        style={{ minWidth: 16, width: 16, height: 14, padding: '0', fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        title="Minimize"
                    >_</button>
                    <button
                        className="win-btn"
                        style={{ minWidth: 16, width: 16, height: 14, padding: '0', fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 2 }}
                        title="Maximize"
                    >□</button>
                    <button
                        className="win-btn"
                        style={{ minWidth: 16, width: 16, height: 14, padding: '0', fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 2, color: '#AA0000', fontWeight: 'bold' }}
                        title="Close"
                    >✕</button>
                </div>

                {/* Address bar */}
                <div style={{ background: '#D4D0C8', padding: '2px 6px', display: 'flex', gap: 4, alignItems: 'center', borderBottom: '1px solid #808080', flexShrink: 0 }}>
                    <span style={{ fontSize: 10, color: '#444' }}>Address:</span>
                    <div className="win-sunken" style={{ flex: 1, padding: '1px 6px', background: '#FFFFFF', fontSize: 11, color: '#000080' }}>
                        about:preview
                    </div>
                    <button className="win-btn" style={{ padding: '1px 8px', fontSize: 10 }}>Go</button>
                </div>

                {/* Preview area */}
                <div
                    className={`${selectedScreenSize === 'web' ? 'max-w-full' : 'max-w-[420px] mx-auto'} flex-1 min-h-0 transition-all duration-300 flex flex-col`}
                    style={{ margin: 4 }}
                >
                    {hasFiles ? (
                        <div className="win-sunken" style={{ flex: 1, overflow: 'hidden', background: '#FFFFFF' }}>
                            {Object.keys(generatedCode).length === 1 && generatedCode["index.html"] ? (
                                <iframe
                                    ref={iframeRef}
                                    title="Website Design Preview"
                                    style={{ width: '100%', height: '100%', border: 'none' }}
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
                        <div className="win-sunken" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#FFFFFF', color: '#808080', gap: 8 }}>
                            <div style={{ fontSize: 40 }}>🖥</div>
                            <div style={{ fontSize: 12, fontWeight: 'bold', color: '#000080' }}>Ready to Build</div>
                            <div style={{ fontSize: 11, color: '#808080' }}>Your website design will appear here.</div>
                            <div style={{ fontSize: 10, color: '#A0A0A0', marginTop: 4, border: '1px solid #C0C0C0', padding: '4px 8px', background: '#F0F0F0' }}>
                                Describe your website in the chat panel →
                            </div>
                        </div>
                    )}
                </div>

                {/* Toolbar */}
                <WebPageTools selectedScreenSize={selectedScreenSize}
                    setSelectedScreenSize={(v: string) => setSelectedScreenSize(v)}
                    generatedCode={generatedCode} />

                {/* Status bar */}
                <div style={{ padding: '2px 6px', fontSize: 10, color: '#444', borderTop: '1px solid #808080', background: '#D4D0C8', flexShrink: 0, display: 'flex', gap: 8 }}>
                    <span style={{ flex: 1 }}>{hasFiles ? '✔ Design loaded' : 'Waiting for design...'}</span>
                    <span>AI Web Generator v1.0</span>
                </div>
            </div>

            {/* setting section */}
            {selectedElement?.tagName == 'IMG' ?
                // @ts-ignore
                <ImageSettingSection selectedEl={selectedElement} /> :
                selectedElement ? <ElementSettingSection selectedEl={selectedElement} clearSelection={() => setSelectedElement(null)} /> : null}
        </div>
    )
}

export default WebsiteDesign
