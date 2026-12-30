import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useVisitorTracker } from "@/components/VisitorTrackerProvider";
import { useChatbot } from "@/contexts/ChatbotContext";
import { supabase } from "@/integrations/supabase/client";
import DOMPurify from "dompurify";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Send, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export const PortfolioChatbot = () => {
  const { trackChatbotQuery } = useVisitorTracker();
  const { isChatOpen, setIsChatOpen } = useChatbot();
  const reduceMotion = useReducedMotion();

  const initialMessage: Message = {
    role: "assistant",
    content:
      "Hi! I'm here to answer questions about Ritvik Indupuri's background, skills, and experience. What would you like to know?",
    timestamp: new Date(),
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleClearChat = () => {
    setMessages([initialMessage]);
    toast.success("Chat history cleared");
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    trackChatbotQuery(input.trim());

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const conversationHistory = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const chatBody = { message: userMessage.content, conversationHistory };
      const { data, error } = await supabase.functions.invoke("portfolio-chatbot", {
        body: chatBody,
      });

      if (error) {
        throw error;
      }

      if (data?.message) {
        const assistantMessage: Message = {
          role: "assistant",
          content: data.message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        throw new Error("No response from chatbot");
      }
    } catch (error) {
      console.error("Chatbot error:", error);
      toast.error("Failed to get response. Please try again.");
      setMessages((prev) => prev.filter((m) => m !== userMessage));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const panelMotion = reduceMotion
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 16, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 12, scale: 0.98 },
      };

  return (
    <>
      <AnimatePresence>
        {!isChatOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.86, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 z-50 sm:bottom-5 sm:right-5"
          >
            <Button
              onClick={() => setIsChatOpen(true)}
              className="h-9 rounded-md border border-border bg-card px-3 text-sm text-foreground shadow-none hover:bg-accent sm:h-11 sm:px-4"
              aria-label="Open portfolio assistant"
            >
              <MessageCircle className="h-4 w-4 text-primary" strokeWidth={1.5} />
              Ask
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            {...panelMotion}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex h-[min(32rem,calc(100dvh-5.5rem))] flex-col overflow-hidden border border-border bg-card sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[34rem] sm:w-[24rem]"
            role="dialog"
            aria-label="Portfolio assistant"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div>
                <h3 className="text-sm font-medium text-foreground">Portfolio Assistant</h3>
                <p className="text-xs text-muted-foreground">Ask me about Ritvik</p>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  onClick={handleClearChat}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                  title="Clear chat history"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                </Button>
                <Button
                  onClick={() => setIsChatOpen(false)}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                  aria-label="Close portfolio assistant"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </Button>
              </div>
            </div>

            <ScrollArea ref={scrollRef} className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.2 }}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] px-3 py-2 ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <div
                        className="text-sm leading-relaxed [&>p]:mb-3 [&>p:last-child]:mb-0 [&_br]:block [&_br]:my-1 [&_strong]:font-semibold [&_ul]:mt-2 [&_ul]:space-y-2"
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(
                            message.content
                              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                              .split("\n\n")
                              .map((p) => {
                                if (p.includes("•")) {
                                  const lines = p.split("\n");
                                  const bullets = lines.filter((l) => l.trim().startsWith("•"));
                                  const nonBullets = lines.filter((l) => !l.trim().startsWith("•"));

                                  let html = "";
                                  if (nonBullets.length > 0) {
                                    html += `<p>${nonBullets.join("<br>")}</p>`;
                                  }
                                  if (bullets.length > 0) {
                                    html +=
                                      "<ul>" +
                                      bullets.map((b) => `<li>${b.replace(/^•\s*/, "")}</li>`).join("") +
                                      "</ul>";
                                  }
                                  return html;
                                }
                                return `<p>${p.replace(/\n/g, "<br>")}</p>`;
                              })
                              .join(""),
                            {
                              ALLOWED_TAGS: ["b", "strong", "i", "em", "br", "p", "ul", "ol", "li"],
                              ALLOWED_ATTR: [],
                            },
                          ),
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
                {isLoading && (
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="inline-flex items-center gap-1.5 border border-border bg-secondary px-3 py-2"
                    aria-label="Thinking"
                  >
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className={`h-1.5 w-1.5 rounded-full bg-primary ${reduceMotion ? "" : "animate-bounce"}`}
                        style={reduceMotion ? undefined : { animationDelay: `${dot * 120}ms` }}
                      />
                    ))}
                  </motion.div>
                )}
              </div>
            </ScrollArea>

            <div className="border-t border-border p-3">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about Ritvik..."
                  disabled={isLoading}
                  maxLength={2000}
                  className="flex-1 border-border bg-background"
                />
                <Button onClick={handleSend} disabled={!input.trim() || isLoading} size="sm" className="px-3">
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                  <span className="sr-only">Send</span>
                </Button>
              </div>
              <p className="mt-2 text-center text-xs text-muted-foreground">AI-powered assistant. Answers may vary.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
