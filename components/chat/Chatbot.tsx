"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Trash2, 
  CornerDownLeft, 
  Recycle,
  HelpCircle,
  ExternalLink
} from "lucide-react";
import { 
  INITIAL_SUGGESTIONS, 
  resolveProjectQuery, 
  SuggestionChip 
} from "@/lib/chatbot-data";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: `### Welcome to RecycleAI Assistant! 🌿

I'm your dedicated interactive guide for the **AI and IoT Based Smart Recycling and Incentive System** FYP.

Ask me anything about how the **AI camera recognizes materials**, how **IoT sensors measure fill level and weight**, how **reward points are allocated**, or what **Recycle Studio** does!

Aap Roman Urdu ya English me koi bhi sawal pooch sakte hain.`,
      timestamp: "Just now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      // focus input when opened
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMessage: ChatMessage = {
      id: "usr-" + Date.now(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Realistic response delay for natural conversational rhythm
    setTimeout(() => {
      const botResponse = resolveProjectQuery(query);
      const botMessage: ChatMessage = {
        id: "bot-" + Date.now(),
        sender: "bot",
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 450);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "cleared-" + Date.now(),
        sender: "bot",
        text: `### Chat Cleared ✨\n\nHow can I help you with the Smart Recycling System? Feel free to ask a new query!`,
        timestamp: "Just now",
      },
    ]);
  };

  const handleSuggestionClick = (chip: SuggestionChip) => {
    handleSendMessage(chip.prompt);
  };

  return (
    <>
      {/* Floating Trigger Button on Bottom-Right */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {/* Floating Tooltip Pill */}
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.6 }}
            onClick={() => setIsOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#111111]/90 backdrop-blur-md border border-[#262626] text-xs font-medium text-white shadow-xl hover:border-[#22C55E]/60 transition-colors group cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping" />
            <span>Have questions? <strong>Ask RecycleAI</strong></span>
          </motion.button>
        )}

        {/* Main Floating Circle Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close RecycleAI Chatbot" : "Open RecycleAI Chatbot"}
          aria-expanded={isOpen}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 relative border ${
            isOpen
              ? "bg-[#161616] border-[#333333] text-white"
              : "bg-[#111111] border-[#22C55E] text-[#22C55E] hover:bg-[#161616] shadow-[#22C55E]/20"
          }`}
        >
          {/* Animated pulse green ring */}
          {!isOpen && (
            <span className="absolute -inset-1 rounded-full border border-[#22C55E]/40 animate-pulse pointer-events-none" />
          )}

          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <div className="relative">
              <Bot className="w-7 h-7 text-[#22C55E]" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#22C55E] border-2 border-[#111111]" />
            </div>
          )}
        </motion.button>
      </div>

      {/* Floating Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[580px] max-h-[82vh] rounded-3xl bg-[#0F0F0F] border border-[#262626] shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#141414] border-b border-[#222222] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#1C1C1C] border border-[#2B2B2B] flex items-center justify-center text-[#22C55E] relative shadow-inner">
                  <Bot className="w-5 h-5 text-[#22C55E]" />
                  <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-[#22C55E] ring-2 ring-[#141414]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      RecycleAI Assistant
                    </h3>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
                      LIVE
                    </span>
                  </div>
                  <p className="text-[11px] text-[#737373] font-mono">
                    Smart Bin &amp; Project Agent
                  </p>
                </div>
              </div>

              {/* Action buttons in header */}
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClearChat}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="p-2 rounded-xl text-[#737373] hover:text-white hover:bg-[#1E1E1E] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="p-2 rounded-xl text-[#737373] hover:text-white hover:bg-[#1E1E1E] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Message Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs sm:text-sm">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed shadow-sm ${
                      msg.sender === "user"
                        ? "bg-[#22C55E] text-[#111111] font-medium rounded-br-xs"
                        : "bg-[#181818] border border-[#262626] text-[#EDEDED] rounded-bl-xs"
                    }`}
                  >
                    {renderFormattedMessage(msg.text)}
                  </div>
                  <span className="text-[10px] text-[#555555] font-mono mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center gap-2 text-[#737373] bg-[#181818] border border-[#262626] px-3.5 py-2.5 rounded-2xl w-fit">
                  <span className="text-xs font-mono text-[#A3A3A3]">RecycleAI thinking</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              {/* Suggestions Chips (shown after welcome message or idle) */}
              {messages.length <= 3 && (
                <div className="pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#737373] mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#22C55E]" />
                    <span>Suggested Questions</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {INITIAL_SUGGESTIONS.map((chip) => (
                      <button
                        key={chip.id}
                        onClick={() => handleSuggestionClick(chip)}
                        className="text-left text-xs px-3 py-1.5 rounded-xl bg-[#141414] hover:bg-[#1E1E1E] border border-[#262626] hover:border-[#22C55E]/40 text-[#D4D4D4] hover:text-[#22C55E] transition-all"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-[#141414] border-t border-[#222222] shrink-0">
              <div className="relative flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about AI, sensors, rewards, or Urdu..."
                  className="w-full bg-[#0A0A0A] border border-[#2B2B2B] focus:border-[#22C55E] rounded-2xl py-3 pl-4 pr-12 text-xs sm:text-sm text-white placeholder-[#555555] focus:outline-none focus:ring-1 focus:ring-[#22C55E] transition-all"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="absolute right-2 p-2 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#111111] disabled:opacity-30 disabled:hover:bg-[#22C55E] transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between text-[10px] text-[#555555] font-mono mt-2 px-1">
                <span>AI &amp; IoT Smart Recycling System</span>
                <span className="text-[#22C55E]">Online</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Helper to render structured markdown-like formatting in messages
 */
function renderFormattedMessage(text: string) {
  const lines = text.split("\n");

  return (
    <div className="space-y-1.5">
      {lines.map((line, index) => {
        const trimmed = line.trim();

        // Level 3 Heading
        if (trimmed.startsWith("### ")) {
          return (
            <h4 key={index} className="font-bold text-white text-sm sm:text-base pt-1 pb-0.5">
              {trimmed.replace("### ", "")}
            </h4>
          );
        }

        // Bullet list item
        if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
          const itemText = trimmed.substring(2);
          return (
            <div key={index} className="flex items-start gap-2 pl-1 text-xs sm:text-sm text-[#CCCCCC]">
              <span className="text-[#22C55E] mt-1 shrink-0">•</span>
              <div>{renderInlineFormat(itemText)}</div>
            </div>
          );
        }

        // Numbered list item
        if (/^\d+\.\s/.test(trimmed)) {
          return (
            <div key={index} className="flex items-start gap-2 pl-1 text-xs sm:text-sm text-[#CCCCCC]">
              <span className="font-mono text-[#22C55E] shrink-0 font-bold">
                {trimmed.match(/^\d+\./)?.[0]}
              </span>
              <div>{renderInlineFormat(trimmed.replace(/^\d+\.\s*/, ""))}</div>
            </div>
          );
        }

        // Empty line
        if (!trimmed) {
          return <div key={index} className="h-1" />;
        }

        // Standard text paragraph
        return (
          <p key={index} className="text-xs sm:text-sm leading-relaxed">
            {renderInlineFormat(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

/**
 * Simple parser for **bold** and `code` inline spans
 */
function renderInlineFormat(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="px-1.5 py-0.5 rounded bg-[#111111] text-[#22C55E] font-mono text-[11px] border border-[#2B2B2B]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

