import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, ArrowRight } from 'lucide-react';

export default function ChatbotWidget({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! 👋 I'm the BuildOps AI assistant. How can we help you scale your architecture or build your next autonomous product?",
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickPills = [
    { label: '🤖 Build AI Agents', query: 'Tell me about your AI Agents & automation service' },
    { label: '⚡ Cloud & DevOps', query: 'How does your Cloud & Kubernetes engineering work?' },
    { label: '⏱️ Delivery Timelines', query: 'What are your typical project delivery timelines?' },
    { label: '📞 Talk to Engineers', query: 'How do I start a project with your team?' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend = null) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: 'Just now'
    };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Bot smart response logic
    setTimeout(() => {
      let botReply = '';
      const lower = query.toLowerCase();

      if (lower.includes('ai') || lower.includes('agent') || lower.includes('swarm')) {
        botReply = "🤖 We engineer autonomous AI agents and agentic pipelines (using LangGraph, DSPy, and custom tool-calling) that automate manual corporate workflows with zero hallucination fences. Sprints typically ship in 3 to 6 weeks.";
      } else if (lower.includes('cloud') || lower.includes('devops') || lower.includes('kubernetes')) {
        botReply = "⚡ Our Cloud & DevSecOps practice sets up multi-region Kubernetes clusters with zero-downtime blue/green deployments and automated Terraform IaC. We typically cut cloud bills by 30% to 50%.";
      } else if (lower.includes('timeline') || lower.includes('duration') || lower.includes('how long') || lower.includes('weeks')) {
        botReply = "⏱️ Our typical delivery sprint runs between 3 to 6 weeks, depending on architecture scope. We work with continuous milestones and weekly progress demos.";
      } else if (lower.includes('price') || lower.includes('pricing') || lower.includes('cost') || lower.includes('budget')) {
        botReply = "🤝 We scope each project individually based on your specific architecture and deliverables. Every project begins with a direct discovery review with our senior engineering team.";
      } else if (lower.includes('start') || lower.includes('contact') || lower.includes('founder') || lower.includes('hire') || lower.includes('call')) {
        botReply = "🚀 Starting is easy! Every discovery inquiry is reviewed directly by our senior engineering leads under mutual NDA with a sub-24h response guarantee.";
      } else {
        botReply = "Thanks for asking! We specialize in custom AI agents, scalable cloud architectures, high-performance web apps, and native mobile apps. Would you like to schedule a 30-min technical review or check out our services?";
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: botReply,
          time: 'Just now'
        }
      ]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 select-none">
      
      {/* Floating Trigger Button - 5px radius, zero shadow */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-[5px] bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] text-white font-semibold text-xs transition-opacity hover:opacity-90"
          aria-label="Open Chatbot"
        >
          <div className="relative">
            <Bot className="w-4 h-4 text-white" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400"></span>
          </div>
          <span>Chat with Us</span>
        </button>
      )}

      {/* Modern Clean Chat Window - 6px radius, zero shadow */}
      {isOpen && (
        <div className="w-[350px] sm:w-[390px] h-[500px] max-h-[85vh] rounded-[6px] bg-[#0A0D14] border border-white/15 flex flex-col overflow-hidden animate-in fade-in duration-200">
          
          {/* Header */}
          <div className="p-3.5 bg-white/[0.02] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-[4px] bg-[#FF5E2B]/10 border border-[#FF5E2B]/20 text-[#FF5E2B]">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5 font-heading">
                  <span>BuildOps Assistant</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded-[2px] bg-[#FF5E2B]/10 text-orange-300 font-semibold">AI</span>
                </div>
                <div className="text-[10px] text-slate-400 flex items-center gap-1">
                  <span>BuildOps AI</span>
                  <span>•</span>
                  <span className="text-emerald-400">Online</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-[4px] text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[84%] p-3 rounded-[5px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#FF5E2B] to-[#EA4C15] text-white font-medium'
                      : 'bg-white/[0.04] text-slate-200 border border-white/10'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="p-2.5 rounded-[5px] bg-white/[0.04] border border-white/10 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5E2B] animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFA03A] animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Pills */}
          <div className="px-3 py-2 bg-black/40 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(pill.query)}
                className="shrink-0 px-2.5 py-1 rounded-[4px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[10px] text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Direct CTA Bar */}
          <div className="px-3.5 py-2 bg-white/[0.01] border-t border-white/10 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Need direct consultation?</span>
            <button
              onClick={() => {
                setIsOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="text-[#FF7A00] font-semibold hover:underline flex items-center gap-1"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 bg-white/[0.02] border-t border-white/10 flex items-center gap-1.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our engineering services..."
              className="flex-1 bg-white/[0.04] border border-white/10 rounded-[4px] px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-[4px] bg-[#FF5E2B] hover:opacity-90 text-white disabled:opacity-30 transition-opacity"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
