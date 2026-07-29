import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  Wand2, 
  Clapperboard, 
  ShieldCheck, 
  Loader2,
  CornerDownLeft,
  Lightbulb
} from 'lucide-react';
import { Project, CopilotMessage } from '../types';

interface CopilotChatDrawerProps {
  project: Project;
  initialPrompt?: string;
}

export const CopilotChatDrawer: React.FC<CopilotChatDrawerProps> = ({
  project,
  initialPrompt,
}) => {
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      content: `Hello! I am **IBM Bob**, your AI Creative Partner powered by Watsonx & Gemini 3.6. \n\nI'm ready to help you brainstorm plot twists, doctor dialogue, flesh out character backstories, or format pitch deck slides for **"${project.title}"**.\n\nHow can I elevate your creative vision today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        'Analyze plot holes in Act 2',
        'Polish protagonist dialogue',
        'Suggest 3 cinematic climaxes',
        'Check worldbuilding consistency',
      ],
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isLoading) return;

    const userMsg: CopilotMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/copilot-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          projectContext: project,
        }),
      });

      if (!res.ok) throw new Error('Failed to get copilot response');

      const data = await res.json();

      const botMsg: CopilotMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        content: data.content || 'I have analyzed your creative request.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: data.suggestedActions || [
          'Generate Shot List',
          'Enhance Visual Prompts',
          'Audit Character Motivation',
        ],
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          sender: 'assistant',
          content: 'Sorry, I encountered an issue connecting to the AI Creative Engine. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-6 shadow-2xl animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="font-extrabold text-base text-white flex items-center gap-2">
              IBM Bob & Watsonx AI Creative Partner
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Active Co-Pilot
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Interactive Creative Partner for "{project.title}"
            </p>
          </div>
        </div>
      </div>

      {/* Message Feed */}
      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-800">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0 mt-1">
                <Sparkles className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-2xl rounded-2xl p-4 space-y-2 text-xs lg:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
              }`}
            >
              <div className="flex items-center justify-between gap-4 text-[10px] opacity-75 pb-1 border-b border-slate-800/40">
                <span className="font-semibold">{msg.sender === 'user' ? 'Creator' : 'IBM AI Partner'}</span>
                <span>{msg.timestamp}</span>
              </div>

              <p className="whitespace-pre-line">{msg.content}</p>

              {/* Action Chips */}
              {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                <div className="pt-2 border-t border-slate-800/60 space-y-1.5">
                  <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                    <Lightbulb className="w-3 h-3 text-amber-400" />
                    Suggested AI Follow-ups:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.suggestedActions.map((act, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(act)}
                        className="text-[11px] bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-slate-700/80 px-2.5 py-1 rounded-lg transition-colors"
                      >
                        {act}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-3 text-xs text-indigo-300 bg-slate-950 p-3 rounded-2xl border border-slate-800 max-w-sm">
            <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
            <span>Watsonx Creative Engine is analyzing story arc...</span>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2 pt-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask IBM Bob to refine dialogue, analyze plot holes, or doctor scenes..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs lg:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
        />

        <button
          id="send-copilot-msg-btn"
          type="submit"
          disabled={!input.trim() || isLoading}
          className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-indigo-600/20 transition-all disabled:opacity-40 shrink-0"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
