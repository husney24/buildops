import React, { useState, useRef, useEffect } from 'react';
import { X, ArrowUp, MessageSquare, ArrowRight, RotateCcw } from 'lucide-react';

const discoverySteps = [
  {
    id: 'services',
    question: 'What services does BuildOpsTech provide?',
    keywords: ['service', 'provide', 'offer', 'build', 'app', 'web', 'mobile', 'software'],
    answer:
      'BuildOpsTech covers Web & Software Development, Mobile Apps, UI/UX & Branding, SEO & Digital Marketing, AI & Business Automation, Infrastructure/Cloud Security, and Ongoing Digital Management.',
    nextIds: ['ongoing', 'ai', 'marketing'],
  },
  {
    id: 'ongoing',
    question: 'What is included in Ongoing Digital Management?',
    keywords: ['ongoing', 'manage', 'management', 'retainer', 'partner', 'all-in-one'],
    answer:
      'Ongoing Digital Management puts one accountable partner in charge of website management, app maintenance, SEO & marketing management, security updates, performance monitoring, and direct technical support.',
    nextIds: ['single-vs-all', 'hosting', 'ownership'],
  },
  {
    id: 'single-vs-all',
    question: 'Can we hire you for just one individual service?',
    keywords: ['one service', 'single', 'only one', 'individual'],
    answer:
      'Yes. You can hire BuildOpsTech for a single service (like a website redesign, SEO audit, or mobile app), combine multiple services into one project, or partner with us continuously.',
    nextIds: ['consult', 'ai', 'marketing'],
  },
  {
    id: 'ai',
    question: 'How do you handle AI integration & automation?',
    keywords: ['ai', 'automat', 'crm', 'workflow', 'chatbot'],
    answer:
      'We connect AI tools, grounded chatbots, CRM pipelines, and third-party APIs to cut repetitive manual admin—always with clean validation and human approval checkpoints where needed.',
    nextIds: ['marketing', 'hosting', 'ownership'],
  },
  {
    id: 'marketing',
    question: 'Do you cover SEO, branding & digital marketing?',
    keywords: ['marketing', 'seo', 'brand', 'design', 'funnel', 'growth'],
    answer:
      'Yes. We handle technical and local SEO, content strategy, conversion optimization, paid campaigns, social management, UI/UX design, and complete brand identity systems.',
    nextIds: ['hosting', 'consult', 'ownership'],
  },
  {
    id: 'hosting',
    question: 'How do hosting, security & maintenance work?',
    keywords: ['host', 'secur', 'maint', 'backup', 'uptime'],
    answer:
      'We manage cloud deployments, Hostinger/server configuration, security headers, automated off-site backups, speed tuning, and routine patching so your platforms remain dependable.',
    nextIds: ['ownership', 'support', 'consult'],
  },
  {
    id: 'ownership',
    question: 'Do we keep full ownership of our code and accounts?',
    keywords: ['own', 'ownership', 'ip', 'account', 'asset', 'rights'],
    answer:
      'Always. Every line of source code, domain registration, hosting environment, and design file remains owned completely by your business.',
    nextIds: ['support', 'consult', 'initial-call'],
  },
  {
    id: 'support',
    question: 'How is ongoing technical support handled?',
    keywords: ['support', 'communicat', 'team', 'reach', 'direct'],
    answer:
      'You collaborate directly with the engineers and specialists delivering your systems—with transparent documentation and clear response channels.',
    nextIds: ['consult', 'initial-call', 'onboarding'],
  },
  {
    id: 'consult',
    question: 'How do consultations & tailored quotes work?',
    keywords: ['price', 'cost', 'quote', 'budget', 'estimate', 'how do consultations'],
    answer:
      'We prepare custom quotes after reviewing your goals, existing systems, and preferred level of ongoing management during an initial consultation.',
    nextIds: ['initial-call', 'onboarding', 'ongoing'],
  },
  {
    id: 'initial-call',
    question: 'What happens during the first consultation?',
    keywords: ['first consultation', 'initial consultation', 'what happens', 'audit'],
    answer:
      'We discuss your operational bottlenecks, website, marketing, or software goals, highlight practical improvements, and agree on whether a focused service or ongoing management fits best.',
    nextIds: ['onboarding', 'ongoing', 'ownership'],
  },
  {
    id: 'onboarding',
    question: 'How does kickoff work once scope is agreed?',
    keywords: ['start', 'onboard', 'kickoff', 'begin', 'ready'],
    answer:
      'Once we confirm your tailored roadmap, we audit existing access cleanly, establish shared milestones, and begin structured delivery without unnecessary delays.',
    nextIds: ['consult', 'support', 'services'],
  },
];

const stepById = Object.fromEntries(discoverySteps.map((s) => [s.id, s]));

const initialSuggestedQuestions = [
  stepById.services.question,
  stepById.ongoing.question,
  stepById['single-vs-all'].question,
];

const initialMessages = [
  {
    id: 1,
    sender: 'bot',
    text: 'Welcome to BuildOpsTech. Choose a question below or type what you need—web, mobile, SEO, AI automation, or ongoing digital management.',
    suggestions: initialSuggestedQuestions,
  },
];

function findMatchingStep(query) {
  const exact = discoverySteps.find((step) => step.question === query);
  if (exact) return exact;

  const lower = query.toLowerCase();
  return discoverySteps.find((step) =>
    step.keywords.some((kw) => lower.includes(kw))
  );
}

function pickNextSuggestions(matchedStep, askedSet, shownSet) {
  const preferredIds = matchedStep ? matchedStep.nextIds : ['services', 'ongoing', 'consult'];
  const orderedCandidates = [
    ...preferredIds.map((id) => stepById[id]).filter(Boolean),
    ...discoverySteps,
  ];

  const picked = [];
  const seenInPick = new Set();

  for (const step of orderedCandidates) {
    if (picked.length >= 3) break;
    if (step.id === matchedStep?.id) continue;
    const key = step.question.toLowerCase();
    if (!askedSet.has(key) && !shownSet.has(key) && !seenInPick.has(key)) {
      picked.push(step.question);
      seenInPick.add(key);
    }
  }

  if (picked.length < 3) {
    for (const step of orderedCandidates) {
      if (picked.length >= 3) break;
      if (step.id === matchedStep?.id) continue;
      const key = step.question.toLowerCase();
      if (!askedSet.has(key) && !seenInPick.has(key)) {
        picked.push(step.question);
        seenInPick.add(key);
      }
    }
  }

  return picked;
}

export default function ChatbotWidget({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [askedQuestions, setAskedQuestions] = useState([]);
  const [shownQuestions, setShownQuestions] = useState(initialSuggestedQuestions);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [isOpen]);

  const handleReset = () => {
    setMessages(initialMessages);
    setAskedQuestions([]);
    setShownQuestions(initialSuggestedQuestions);
    setInput('');
    setIsTyping(false);
  };

  const handleSend = (textToSend = null) => {
    const query = (textToSend || input).trim();
    if (!query || isTyping) return;

    const updatedAsked = [...askedQuestions, query];
    setAskedQuestions(updatedAsked);

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: query },
    ]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const matched = findMatchingStep(query);
      const replyText = matched
        ? matched.answer
        : 'BuildOpsTech handles web & mobile engineering, UI/UX, SEO, marketing, AI automation, and ongoing digital management. Click "Book Consultation" below to reach our team directly.';

      const askedSet = new Set(updatedAsked.map((q) => q.toLowerCase()));
      const shownSet = new Set(shownQuestions.map((q) => q.toLowerCase()));
      const nextSuggestions = pickNextSuggestions(matched, askedSet, shownSet);

      if (nextSuggestions.length > 0) {
        setShownQuestions((prev) => [...prev, ...nextSuggestions]);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: replyText,
          suggestions: nextSuggestions,
        },
      ]);
      setIsTyping(false);
    }, 320);
  };

  const latestMessage = messages[messages.length - 1];
  const activeSuggestions =
    !isTyping && latestMessage?.sender === 'bot' ? latestMessage.suggestions || [] : [];

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0C101A]/95 backdrop-blur-md hover:bg-[#141A29] border border-white/15 hover:border-[#FF5E2B]/60 text-white shadow-[0_14px_34px_rgba(0,0,0,0.7)] transition-colors"
          aria-label="Open Ask interactive service guide"
        >
          <MessageSquare className="w-4 h-4 text-[#FF5E2B] shrink-0" />
          <span className="text-xs font-bold font-heading tracking-tight">
            Ask<span className="text-[#FF5E2B]">...</span>
          </span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask BuildOpsTech Interactive Guide"
          className="w-[calc(100vw-2rem)] sm:w-[395px] h-[530px] max-h-[82vh] rounded-[12px] bg-[#080A0F] border border-white/[0.14] shadow-[0_28px_80px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden relative"
        >
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#FF5E2B]/50 to-transparent shrink-0" />

          {/* Header */}
          <div className="px-5 py-3.5 bg-[#0C0F18] border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-base font-black text-white font-heading tracking-tight">
                  Ask<span className="text-[#FF5E2B]">...</span>
                </span>
                <span className="text-[11px] text-slate-400">
                  BuildOpsTech
                </span>
              </div>
              <div className="text-[10px] text-slate-500 truncate">
                Automated interactive guide · Runs locally in your browser
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-[6px] text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Reset conversation"
                  title="Reset conversation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-[6px] text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close Ask assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {msg.sender === 'user' ? (
                  <div className="max-w-[85%] px-3.5 py-2.5 rounded-[10px] rounded-tr-[3px] bg-[#FF5E2B] text-white text-[13px] leading-[1.5] font-medium">
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                ) : (
                  <div className="max-w-[92%] pl-3 border-l-2 border-[#FF5E2B]/60 text-[13px] leading-[1.6] text-slate-200">
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                )}
              </div>
            ))}

            {activeSuggestions.length > 0 && (
              <div className="pt-1">
                <div className="text-[11px] font-medium text-slate-500 pb-1.5">
                  {messages.length === 1 ? 'Start exploring' : 'Next step questions'}
                </div>
                <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
                  {activeSuggestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => handleSend(question)}
                      className="w-full py-2.5 px-1 text-left text-xs text-slate-300 hover:text-white flex items-center justify-between gap-3 group transition-colors"
                    >
                      <span className="truncate">{question}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#FF7A00] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isTyping && (
              <div className="pl-3 border-l-2 border-[#FF5E2B]/40 flex items-center gap-1.5 py-1" aria-label="Preparing response">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse [animation-delay:300ms]" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Composer */}
          <div className="p-4 pt-3 bg-[#0C0F18] border-t border-white/[0.08] space-y-2.5 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 rounded-[8px] bg-[#06070B] border border-white/[0.12] focus-within:border-[#FF5E2B] pl-3.5 pr-1.5 py-1.5 transition-colors"
            >
              <label htmlFor="ask-guide-input" className="sr-only">
                Ask a question about BuildOpsTech services
              </label>
              <input
                id="ask-guide-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask..."
                className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none min-w-0"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send question"
                className={`w-7 h-7 rounded-[6px] flex items-center justify-center transition-colors shrink-0 ${
                  input.trim() && !isTyping
                    ? 'bg-[#FF5E2B] hover:bg-[#ff6e3d] text-white'
                    : 'bg-white/[0.06] text-slate-500 cursor-not-allowed'
                }`}
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[11px] px-0.5">
              <span className="text-slate-500">Conversations are not stored</span>
              <a
                href="/contact"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  setIsOpen(false);
                  if (onOpenContact) onOpenContact();
                }}
                className="text-[#FF7A00] hover:text-white font-semibold flex items-center gap-1 transition-colors shrink-0"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
