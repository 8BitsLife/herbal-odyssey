import type React from "react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/ui/PageHeader";
import { vaidyaPrompts } from "@/features/chatbot/mock";
import { askVaidya } from "@/features/chatbot/engine";
import { getPlants } from "@/features/plants/api";
import { LeafIcon, SendIcon, RestartIcon } from "@/components/ui/Icon";

type Message = {
  sender: "user" | "vaidya";
  text: string;
};

const specimenCount = getPlants().length;
const symptomCount = new Set(getPlants().flatMap((p) => p.ailments)).size;

const welcome: Message = {
  sender: "vaidya",
  text: `Namaste. I keep this herbarium's ledger — ${specimenCount} specimens and ${symptomCount} recorded symptoms across the five AYUSH traditions.\n\nAsk about a plant, a symptom, a preparation, or how the traditions differ.`,
};

/* Render engine text: paragraphs split on \n\n, lines on \n, and
   [label](/path) becomes a router link. */
function RichText({ text }: { text: string }) {
  const renderLine = (line: string, key: number) => {
    const parts: React.ReactNode[] = [];
    const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let last = 0;
    let match;
    while ((match = regex.exec(line)) !== null) {
      if (match.index > last) parts.push(line.slice(last, match.index));
      parts.push(
        <Link key={`${key}-${match.index}`} to={match[2]}>
          {match[1]}
        </Link>,
      );
      last = regex.lastIndex;
    }
    if (last < line.length) parts.push(line.slice(last));
    return parts;
  };

  return (
    <>
      {text.split("\n\n").map((para, pi) => (
        <p key={pi}>
          {para.split("\n").map((line, li, arr) => (
            <span key={li}>
              {renderLine(line, li)}
              {li < arr.length - 1 && <br />}
            </span>
          ))}
        </p>
      ))}
    </>
  );
}

export function AskVaidyaPage() {
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const logEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  const send = (text: string) => {
    if (!text.trim() || isTyping) return;
    setMessages((prev) => [...prev, { sender: "user", text: text.trim() }]);
    setInputText("");
    setIsTyping(true);
    setTimeout(() => {
      const reply = askVaidya(text);
      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "vaidya", text: reply }]);
      inputRef.current?.focus();
    }, 650);
  };

  const reset = () => {
    setMessages([welcome]);
    setIsTyping(false);
    inputRef.current?.focus();
  };

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="The consulting room"
        title="Ask Vaidya"
        description="A ledger-keeper for the herbarium. Every answer is drawn from the same specimen records that fill the garden, the search, and the comparison pages."
      />

      <div className="vaidya-layout">
        {/* ---------- prompt rail ---------- */}
        <aside className="vaidya-rail">
          <p className="mono-label">Try asking</p>
          <div className="vaidya-chips">
            {vaidyaPrompts.map((prompt) => (
              <button
                key={prompt}
                className="vaidya-chip"
                onClick={() => send(prompt)}
                disabled={isTyping}
              >
                {prompt}
              </button>
            ))}
          </div>
          <div className="vaidya-scope">
            <LeafIcon width={14} height={14} />
            <span>
              Reading from {specimenCount} specimens · {symptomCount} symptoms
            </span>
          </div>
        </aside>

        {/* ---------- the consultation ---------- */}
        <section className="vaidya-shell">
          <header className="vaidya-head">
            <span className="vaidya-ident">
              <span className="icon-badge">
                <LeafIcon width={16} height={16} />
              </span>
              <span>
                <strong>Vaidya</strong>
                <small>ledger-keeper of the garden</small>
              </span>
            </span>
            <button
              className="vaidya-reset"
              onClick={reset}
              aria-label="Start a new consultation"
              title="New consultation"
            >
              <RestartIcon width={15} height={15} />
              New consultation
            </button>
          </header>

          <div className="vaidya-log" role="log" aria-live="polite">
            {messages.map((msg, index) => (
              <article
                key={index}
                className={msg.sender === "user" ? "vaidya-msg user" : "vaidya-msg bot"}
              >
                <span className="who">{msg.sender === "user" ? "You" : "Vaidya"}</span>
                <RichText text={msg.text} />
              </article>
            ))}
            {isTyping && (
              <div className="vaidya-msg bot vaidya-typing" aria-label="Vaidya is writing">
                <span className="tdot" />
                <span className="tdot" />
                <span className="tdot" />
              </div>
            )}
            <div ref={logEndRef} />
          </div>

          <form
            className="vaidya-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(inputText);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about a plant, a symptom, or a preparation…"
              aria-label="Your question for the Vaidya"
              disabled={isTyping}
            />
            <button
              type="submit"
              className="button"
              disabled={isTyping || !inputText.trim()}
              aria-label="Send question"
            >
              <SendIcon width={17} height={17} />
            </button>
          </form>
          <p className="vaidya-note">
            Educational reference from the herbarium's records — not medical advice.
          </p>
        </section>
      </div>
    </div>
  );
}
