import React, { useState, useRef, useEffect } from 'react';
import { X, Send, MessageSquare, ArrowRight } from 'lucide-react';

export default function ChatbotWidget({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello. Ask about how BuildOps Tech builds, automates, markets, manages, secures, or supports your business operations.",
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickPills = [
    { label: 'All Services', query: 'What services does BuildOps Tech provide?' },
    { label: 'AI & Operations', query: 'How do you handle AI automation and business management?' },
    { label: 'Marketing & SEO', query: 'Do you cover digital marketing, SEO, and branding?' },
    { label: 'Consultations & Quotes', query: 'How do quotes and consultations work?' },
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

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: 'Just now'
    };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let botReply = '';
      const lower = query.toLowerCase();

      if (lower.includes('price') || lower.includes('cost') || lower.includes('quote') || lower.includes('consult')) {
        botReply = "We do not use one-size-fits-all public pricing. We review your business goals, technical systems, and ongoing support needs during an initial consultation, then deliver a tailored proposal and custom quote.";
      } else if (lower.includes('marketing') || lower.includes('seo') || lower.includes('brand')) {
        botReply = "We handle digital marketing funnels, technical SEO, and full brand identity and design systems so your positioning, visibility, and customer acquisition work together seamlessly.";
      } else if (lower.includes('ai') || lower.includes('automat') || lower.includes('manage') || lower.includes('crm')) {
        botReply = "Our automation and operations practice connects AI assistants, CRM pipelines, booking workflows, and internal tools while giving you ongoing business management support.";
      } else if (lower.includes('host') || lower.includes('secur') || lower.includes('maint') || lower.includes('support')) {
        botReply = "Beyond building new software, we manage cloud hosting, security hardening, backups, proactive maintenance, and direct ongoing support so your business stays protected and reliable.";
      } else if (lower.includes('service') || lower.includes('build') || lower.includes('app')) {
        botReply = "BuildOps Tech covers web and mobile apps, AI automation, digital marketing, SEO, branding, business management, maintenance, support, hosting, security, and strategic consulting under one roof.";
      } else {
        botReply = "We partner with businesses across technology, digital transformation, marketing, automation, and ongoing management. Click 'Book Consultation' below to tell us about your business needs.";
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
    }, 450);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 select-none">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-[#0B0E17] hover:bg-[#121624] border border-white/20 text-white font-semibold text-xs transition-colors"
          aria-label="Open Assistant"
        >
          <MessageSquare className="w-4 h-4 text-[#FF5E2B]" />
          <span>Questions? Ask Us</span>
        </button>
      )}

      {isOpen && (
        <div className="w-[350px] sm:w-[390px] h-[490px] max-h-[85vh] rounded-[8px] bg-[#0A0D14] border border-white/15 flex flex-col overflow-hidden">
          <div className="p-4 bg-white/[0.02] border-b border-white/10 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white font-heading">BuildOps Assistant</div>
              <div className="text-[11px] text-slate-400">Questions about services &amp; consultations</div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-[4px] text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close Assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-[6px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#FF5E2B] text-white font-medium'
                      : 'bg-white/[0.04] text-slate-200 border border-white/10'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="px-3 py-2 rounded-[6px] bg-white/[0.04] border border-white/10 text-[11px] text-slate-400">
                  Typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="px-3 py-2 bg-black/40 border-t border-white/5 flex gap-1.5 overflow-x-auto">
            {quickPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(pill.query)}
                className="shrink-0 px-2.5 py-1 rounded-[4px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                {pill.label}
              </button>
            ))}
          </div>

          <div className="px-4 py-2.5 bg-white/[0.015] border-t border-white/10 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Ready for a tailored quote?</span>
            <button
              onClick={() => {
                setIsOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="text-[#FF7A00] font-semibold hover:underline flex items-center gap-1"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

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
              placeholder="Ask about services, automation, or support..."
              className="flex-1 bg-white/[0.04] border border-white/10 rounded-[4px] px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5E2B]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-[4px] bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white disabled:opacity-30 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
