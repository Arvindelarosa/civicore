"use client";
import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Bot, User, FileText, Activity } from "lucide-react";
import { Card, Input } from "@/components/ui";

type Message = {
    id: string;
    role: "user" | "assistant";
    content: string;
    time: string;
    action?: { label: string; href: string };
};

const INITIAL_MESSAGES: Message[] = [
    {
        id: "1",
        role: "assistant",
        content: "Hi! I'm your SmartBarangay AI Assistant. How can I help you today? You can ask me about barangay services, how to request documents, or report issues.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
];

export default function AIAssistantPage() {
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: input,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // AI Logic Simulation
        setTimeout(() => {
            let response = "I'm sorry, I didn't quite understand that. Could you ask about barangay clearances, residency certificates, or reporting an incident?";
            let action;

            if (userMsg.content.toLowerCase().includes("clearance") || userMsg.content.toLowerCase().includes("document")) {
                response = "You can request a Barangay Clearance online through the Resident Portal. The fee is ₱100.00 and processing usually takes 1-2 working days. Would you like to go to the requests page now?";
                action = { label: "Request Document", href: "/resident/requests" };
            } else if (userMsg.content.toLowerCase().includes("report") || userMsg.content.toLowerCase().includes("incident") || userMsg.content.toLowerCase().includes("noise")) {
                response = "To report an incident, you need to file a formal complaint through the incident reporting system. Please provide a detailed description and attach any relevant photos.";
                action = { label: "File Incident Report", href: "/resident/incidents" };
            } else if (userMsg.content.toLowerCase().includes("announcement") || userMsg.content.toLowerCase().includes("news")) {
                response = "You can view all recent barangay announcements, alerts, and upcoming events on the Announcements page.";
                action = { label: "View Announcements", href: "/resident/announcements" };
            }

            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: response,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                action
            }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col pt-4">
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-purple-600" /> AI Assistant
                </h1>
                <p className="text-slate-500 text-sm">Ask questions about community services and platform features</p>
            </div>

            <Card className="flex-1 flex flex-col p-0 overflow-hidden bg-slate-50 border-slate-200">
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex gap-3 md:gap-4 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${msg.role === "user" ? "bg-blue-600 border-2 border-blue-200" : "bg-gradient-to-br from-purple-500 to-purple-700 shadow-md"}`}>
                                {msg.role === "user" ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                            </div>

                            <div className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                                <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed ${msg.role === "user"
                                        ? "bg-blue-600 text-white rounded-tr-sm"
                                        : "bg-white text-slate-700 border border-slate-100 rounded-tl-sm"
                                    }`}>
                                    {msg.content}
                                </div>

                                {msg.action && (
                                    <div className="mt-2 text-xs">
                                        <a href={msg.action.href} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-full font-semibold transition-colors">
                                            <FileText className="w-3.5 h-3.5" /> {msg.action.label}
                                        </a>
                                    </div>
                                )}

                                <span className="text-[10px] text-slate-400 mt-1.5 px-1">{msg.time}</span>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-4 max-w-[80%] mr-auto">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 shadow-md flex items-center justify-center flex-shrink-0 mt-1">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-white border text-slate-700 px-4 py-3.5 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1">
                                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="p-4 bg-white border-t border-slate-100 relative shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)]">
                    <div className="absolute top-0 inset-x-0 h-4 -mt-4 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                    <div className="relative flex items-center gap-2 max-w-3xl mx-auto">
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && handleSend()}
                            placeholder="Type your question here..."
                            className="flex-1 pl-4 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 outline-none hover:bg-slate-100/50 transition-colors shadow-inner-sm text-sm"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white rounded-xl transition-all shadow-sm active:scale-95"
                        >
                            <Send className="w-4 h-4 ml-0.5" />
                        </button>
                    </div>
                    <div className="text-center mt-2.5">
                        <span className="text-[10px] text-slate-400">AI responses are simulated for demonstration purposes.</span>
                    </div>
                </div>
            </Card>
        </div>
    );
}
