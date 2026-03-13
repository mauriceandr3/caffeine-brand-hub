import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Coffee, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Message {
  id: number;
  role: "user" | "agent";
  text: string;
}

const CANNED_RESPONSES: { keywords: string[]; response: string }[] = [
  {
    keywords: ["logo", "lockup", "logomark", "wordmark"],
    response:
      "The Caffeine logo comes in three variants: Lockup (icon + wordmark), Logomark (icon only), and Wordmark (text only). Always use the approved SVG files and maintain clear space equal to the height of the letter 'C' around the logo.",
  },
  {
    keywords: ["color", "colour", "palette", "hex", "brand color"],
    response:
      "The Caffeine primary brand color is #DDF730 (bright yellow-green). The extended palette includes Brand Light (#E5FA5C), Brand Dark (#C4DB20), Foreground (#ededed), and Background (#0a0a0a). Never use gradients in brand-critical contexts.",
  },
  {
    keywords: ["font", "typography", "typeface", "type", "text"],
    response:
      "Caffeine uses Bricolage Grotesque for headings and display text, and Plus Jakarta Sans for body copy and UI. The scale runs from Display (48px) to Caption (12px). Always use these approved typefaces — never substitute with system fonts.",
  },
  {
    keywords: ["voice", "tone", "writing", "copy", "message"],
    response:
      "Caffeine's voice is Bold & Direct, Approachable, Technical but Human, and Inspiring. We speak with confidence, avoid jargon, and always lead with value. Our tone is developer-friendly but never condescending.",
  },
  {
    keywords: ["upload", "asset", "file", "add"],
    response:
      "You can upload brand assets via the Upload section in the sidebar (sign-in required). Supported formats include SVG, PNG, PDF, and common font files. Assets are organized by category: Logo, Colors, Typography, Templates, and Inspiration.",
  },
  {
    keywords: ["template", "deck", "presentation", "slide"],
    response:
      "Caffeine's approved templates include the Pitch Deck, Social Media Kit, Email Signature, Press Release, and Brand Brief. These are available in the Templates section for signed-in users.",
  },
  {
    keywords: ["guideline", "rule", "usage"],
    response:
      "Key brand rules: Always maintain logo clear space, never stretch or recolor the logo, use only approved typefaces, follow the defined color palette, and ensure accessible contrast ratios in all digital materials.",
  },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: 0,
    role: "agent",
    text: "Hi! I'm your Caffeine Brand Agent. Ask me about logo usage, colors, typography, voice & tone, or anything else related to the Caffeine brand.",
  },
];

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const entry of CANNED_RESPONSES) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return entry.response;
    }
  }
  return "That's a great question about the Caffeine brand! For detailed guidelines on this topic, check the relevant section in the sidebar or reach out to the brand team at brand@caffeine.ai.";
}

export default function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change or typing indicator toggles
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional scroll trigger
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isTyping]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { id: Date.now(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const agentMsg: Message = {
        id: Date.now() + 1,
        role: "agent",
        text: getResponse(text),
      };
      setMessages((prev) => [...prev, agentMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <aside className="w-[320px] min-w-[320px] h-screen border-l border-border flex flex-col bg-sidebar">
      {/* Header */}
      <div className="px-4 py-4 border-b border-border flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
          <Coffee className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="text-[14px] font-semibold text-foreground font-display">
            Brand Agent
          </p>
          <p className="text-[11px] text-muted-foreground">
            Ask me anything brand-related
          </p>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 px-3 py-3">
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex",
                msg.role === "user"
                  ? "justify-end"
                  : "justify-start items-start gap-2",
              )}
            >
              {msg.role === "agent" && (
                <div className="w-6 h-6 rounded-md bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Coffee className="w-3 h-3 text-primary" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-surface text-foreground rounded-bl-sm",
                )}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start gap-2">
              <div className="w-6 h-6 rounded-md bg-primary/20 flex items-center justify-center shrink-0">
                <Coffee className="w-3 h-3 text-primary" />
              </div>
              <div className="bg-surface rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="px-3 pb-4 pt-2 border-t border-border">
        <div className="flex gap-2 items-end">
          <Textarea
            data-ocid="chat.input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about the Caffeine brand..."
            rows={2}
            className="flex-1 resize-none rounded-xl text-[13px] bg-surface border-border focus-visible:ring-primary/50 min-h-0"
          />
          <Button
            type="button"
            data-ocid="chat.send.button"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            size="icon"
            className="w-9 h-9 rounded-xl bg-primary hover:bg-primary/90 shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </aside>
  );
}
