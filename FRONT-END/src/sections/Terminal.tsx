import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import Section from "../components/Section";
import type { TerminalLine } from "../types";
import { commandNames, completeCommand, runCommand } from "../utils/terminal";

type Entry = { id: number; command: string; lines: TerminalLine[] };

const Terminal = () => {
  const [entries, setEntries] = useState<Entry[]>([
    { id: 0, command: "help", lines: runCommand("help") },
  ]);
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    screen.current!.scrollTop = screen.current!.scrollHeight;
  }, [entries]);

  function run(text: string) {
    const name = text.trim().toLowerCase();
    if (!name) return;
    setCommand("");
    setHistory([...history, name]);
    setPosition(history.length + 1);
    if (name === "clear") return setEntries([]);
    setEntries([
      ...entries,
      {
        id: history.length + 1,
        command: name,
        lines: runCommand(name, navigate),
      },
    ]);
  }

  function handleKeys(event: React.KeyboardEvent) {
    // Tab só completa quando há o que completar; senão, segue para o próximo campo.
    if (event.key === "Tab" && !event.shiftKey) {
      const completed = completeCommand(command);
      if (completed === command) return;
      event.preventDefault();
      return setCommand(completed);
    }
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(history.length, position + step));
    setPosition(next);
    setCommand(history[next] ?? "");
  }

  return (
    <Section id="terminal" title="Prefere conversar pelo terminal?">
      <div
        data-reveal
        className="border-line overflow-hidden rounded-2xl border bg-[#0a0f1a] font-mono text-sm text-[#f1f5f9] md:text-base"
      >
        <p className="border-b border-[#263147] px-5 py-3 text-sm text-[#94a3b8]">
          joao@portfolio
        </p>
        <div
          ref={screen}
          role="log"
          aria-label="Saída do terminal"
          tabIndex={0}
          className="h-80 space-y-5 overflow-y-auto p-5"
        >
          {entries.map((entry) => (
            <div key={entry.id}>
              <p>
                <span className="text-[#00d9ff]">~ $</span> {entry.command}
              </p>
              {entry.lines.map((line, index) => (
                <p
                  key={line.text}
                  className="typed flex flex-wrap gap-x-4 break-words"
                  style={{ animationDelay: `${index * 0.12}s` }}
                >
                  {line.label && (
                    <span className="min-w-20 text-[#8fb4ff] sm:min-w-44">
                      {line.label}
                    </span>
                  )}
                  {line.url ? (
                    <a
                      href={line.url}
                      target="_blank"
                      rel="noreferrer"
                      className="min-w-0 break-all underline underline-offset-4 hover:text-[#00d9ff]"
                    >
                      {line.text}
                    </a>
                  ) : (
                    <span className="min-w-0 whitespace-pre-wrap">
                      {line.text}
                    </span>
                  )}
                </p>
              ))}
            </div>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(command);
          }}
          className="flex gap-3 border-t border-[#263147] px-5 py-3 focus-within:border-[#00d9ff] focus-within:bg-[#111827]"
        >
          <label htmlFor="command" className="text-[#00d9ff]">
            <span aria-hidden="true">~ $</span>
            <span className="sr-only">Comando</span>
          </label>
          <input
            id="command"
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            onKeyDown={handleKeys}
            placeholder="digite help ou use Tab para completar"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="min-w-0 flex-1 text-base outline-none placeholder:text-[#94a3b8]"
          />
        </form>
        <div className="flex flex-wrap gap-2 px-5 pb-5">
          {commandNames.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => run(name)}
              className="cursor-pointer rounded-md border border-[#263147] px-3 py-2 text-sm hover:border-[#00d9ff]"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Terminal;
