'use client';

import { useChat } from '@ai-sdk/react';
import { TextStreamChatTransport } from 'ai';
import { useState, useRef, useEffect } from 'react';
import { Bot, User, Play, Loader2, Sparkles, Terminal, Shield, Scale, Code2, Cpu } from 'lucide-react';
import { clsx } from 'clsx';

export default function Home() {
  const { messages, sendMessage, status } = useChat({
    transport: new TextStreamChatTransport({ api: '/api/debate' }),
  });

  const [code, setCode] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of debate
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const isLoading = status === 'submitted' || status === 'streaming';

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    sendMessage({ text: code });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(e.target.value);
  };

  const getAgentIcon = (text: string) => {
    if (text.includes('CRITIC:')) return <Bot className="w-6 h-6 text-red-400" />;
    if (text.includes('DEFENDER:')) return <Shield className="w-6 h-6 text-blue-400" />;
    if (text.includes('MODERATOR:')) return <Scale className="w-6 h-6 text-green-400" />;
    return <Cpu className="w-6 h-6 text-cyan-400" />;
  };

  const getAgentName = (text: string) => {
    if (text.includes('CRITIC:')) return 'CRITIC';
    if (text.includes('DEFENDER:')) return 'DEFENDER';
    if (text.includes('MODERATOR:')) return 'MODERATOR';
    return 'SYSTEM';
  }

  return (
    <main className="min-h-screen">
      <header className="fixed top-0 w-full z-50 bg-[#020808]/80 backdrop-blur-xl border-b border-white/10 shadow-lg">
        <div className="max-w-[1200px] mx-auto p-4 flex items-center gap-3">
          <div className="p-1.5 bg-gradient-to-tr from-[rgb(var(--neon-green))] to-cyan-500 rounded shadow-[0_0_15px_rgba(62,240,199,0.5)]">
            <Code2 className="w-5 h-5 text-black" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            DevDebate
          </h1>
        </div>
      </header>

      <div className="app-container">

        {/* TOP CARD: CODE INPUT */}
        <div className="glass-panel editor-wrapper">
          <div className="panel-title">
            <Terminal className="w-4 h-4" />
            <span>input.tsx</span>
          </div>

          <textarea
            className="code-input"
            placeholder="// Paste your code here for global domination..."
            value={code}
            onChange={handleInputChange}
            spellCheck={false}
          />

          <div className="action-bar">
            <button
              onClick={onSubmit}
              disabled={isLoading || !code.trim()}
              className="btn-debate"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
              {isLoading ? 'INITIATING...' : 'START DEBATE'}
            </button>
          </div>
        </div>

        {/* BOTTOM CARD: LIVE FEED */}
        <div className="glass-panel min-h-[500px] flex flex-col">
          <div className="panel-title">
            <Scale className="w-4 h-4" />
            <span>Live Debate Feed</span>
            {isLoading && <span className="ml-auto w-2 h-2 bg-[rgb(var(--neon-green))] rounded-full animate-pulse shadow-[0_0_10px_rgb(var(--neon-green))]" />}
          </div>

          <div className="flex-grow flex flex-col gap-6 p-4 overflow-y-auto max-h-[800px]">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center opacity-30 mt-20 gap-4">
                <div className="node-circle w-24 h-24 border-dashed">
                  <Cpu className="w-10 h-10 text-[rgb(var(--neon-green))]" />
                </div>
                <div className="text-sm font-mono tracking-widest uppercase">Systems Online. Creating Arena...</div>
              </div>
            )}

            {messages.map((m) => (
              <div key={m.id} className={clsx("flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700", m.role === 'user' ? "flex-row-reverse" : "flex-row")}>

                {/* Avatar / Node Circle */}
                <div className="flex-shrink-0">
                  {m.role === 'user' ? (
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                      <User className="w-5 h-5 text-gray-300" />
                    </div>
                  ) : (
                    <div className="node-circle relative group">
                      <div className="absolute inset-0 rounded-full border border-[rgb(var(--neon-green))] opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
                      {getAgentIcon(m.parts[0]?.type === 'text' ? m.parts[0].text : '')}
                    </div>
                  )}
                </div>

                {/* Message Content */}
                <div className={clsx("flex flex-col max-w-[80%]", m.role === 'user' && "items-end")}>
                  {m.role !== 'user' && (
                    <span className="text-xs font-bold text-[rgb(var(--neon-green))] tracking-widest mb-2 opacity-80 uppercase">
                      {getAgentName(m.parts[0]?.type === 'text' ? m.parts[0].text : '')}
                    </span>
                  )}

                  <div className={clsx("p-6 rounded-2xl glass-panel border-none bg-black/20 text-sm leading-relaxed text-gray-200 font-sans shadow-none",
                    m.role === 'user' ? "bg-white/5" : "")}>
                    {m.parts.map((part, i) => {
                      if (part.type === 'text') {
                        // Removing the Agent Name prefix from the text if present, to avoid duplication with the header
                        const text = part.text.replace(/^(CRITIC:|DEFENDER:|MODERATOR:)\s*/, '');
                        return <span key={i} className="whitespace-pre-wrap">{text}</span>;
                      }
                      return null;
                    })}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

      </div>
    </main>
  );
}
