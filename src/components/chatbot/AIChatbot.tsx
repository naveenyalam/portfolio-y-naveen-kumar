"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const responses: Record<string, string> = {
  default: "Hey! I'm Naveen's AI assistant. Ask me about his skills, projects, experience, or contact info!",
  skills: "Naveen is skilled in React.js, Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP, and more. He builds immersive, high-performance frontends.",
  projects: "Naveen has built this futuristic portfolio, AI dashboards, and e-commerce platforms. Check out the Projects section!",
  experience: "Naveen is a Frontend Developer focused on visually stunning digital experiences with modern React tools.",
  contact: "Reach Naveen at naveenyalam79@gmail.com, GitHub @naveenyalam, or LinkedIn. Use the Contact section above!",
  hello: "Hello! 👋 Ask me about Naveen's skills, projects, or how to get in touch!",
};

function getResponse(input: string): string {
  const l = input.toLowerCase();
  if (l.includes("skill") || l.includes("tech")) return responses.skills;
  if (l.includes("project") || l.includes("work")) return responses.projects;
  if (l.includes("experience") || l.includes("job")) return responses.experience;
  if (l.includes("contact") || l.includes("email") || l.includes("hire")) return responses.contact;
  if (l.includes("hi") || l.includes("hello") || l.includes("hey")) return responses.hello;
  return "Great question! For detailed inquiries, email Naveen at naveenyalam79@gmail.com or use the contact form above!";
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "assistant", content: responses.default },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: messages.length, role: "user", content: input.trim() };
    setMessages((p) => [...p, userMsg]);
    const q = input;
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setMessages((p) => [...p, { id: p.length, role: "assistant", content: getResponse(q) }]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-mid)] text-white shadow-2xl flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle AI assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X size={22} /></motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MessageCircle size={22} /></motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden shadow-2xl"
            style={{ background: "var(--glass)", backdropFilter: "blur(40px) saturate(180%)", WebkitBackdropFilter: "blur(40px) saturate(180%)", border: "1px solid var(--glass-border)" }}
          >
            <div className="p-4 border-b border-[var(--border)] flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-mid)] flex items-center justify-center text-white"><Sparkles size={16} /></div>
              <div>
                <h4 className="text-sm font-semibold text-foreground">AI Assistant</h4>
                <p className="text-[11px] text-muted-foreground">Ask about Naveen</p>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-emerald-500">Online</span>
              </div>
            </div>

            <div className="h-72 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "assistant" && <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-mid)] flex items-center justify-center flex-shrink-0"><Bot size={13} className="text-white" /></div>}
                  <div className={`max-w-[75%] px-3 py-2 rounded-xl text-xs leading-relaxed ${msg.role === "user" ? "bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-mid)] text-white rounded-br-sm" : "bg-[var(--muted)] text-foreground rounded-bl-sm"}`}>{msg.content}</div>
                  {msg.role === "user" && <div className="w-7 h-7 rounded-lg bg-[var(--muted)] flex items-center justify-center flex-shrink-0"><User size={13} className="text-muted-foreground" /></div>}
                </motion.div>
              ))}
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 items-start">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-mid)] flex items-center justify-center flex-shrink-0"><Bot size={13} className="text-white" /></div>
                  <div className="bg-[var(--muted)] px-4 py-3 rounded-xl rounded-bl-sm flex gap-1">
                    {[0, 1, 2].map((d) => (<motion.span key={d} className="w-1.5 h-1.5 rounded-full bg-muted-foreground" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }} />))}
                  </div>
                </motion.div>
              )}
              <div ref={endRef} />
            </div>

            <div className="p-3 border-t border-[var(--border)]">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about skills, projects..." className="flex-1 px-3 py-2 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[var(--accent)]/50 transition-colors" />
                <motion.button type="submit" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} disabled={!input.trim()} className="w-9 h-9 rounded-xl bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-mid)] text-white flex items-center justify-center disabled:opacity-40 shadow-lg"><Send size={14} /></motion.button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
