"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  CornerDownLeft,
  Hash,
  Mail,
  Search,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { emailComposeUrl, sectionLinks, siteConfig } from "@/data/site";
import { OPEN_COMMAND_EVENT } from "@/lib/command";
import { useDialog } from "@/lib/useDialog";
import { cn } from "@/lib/utils";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { useRouter } from "next/navigation";

type CommandItem = {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  useDialog(open, close);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          close();
        } else {
          openPalette();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_COMMAND_EVENT, openPalette);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_COMMAND_EVENT, openPalette);
    };
  }, [open, close, openPalette]);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const commands = useMemo<CommandItem[]>(() => {
    const goTo = (hash: string) => {
      setOpen(false);
      const target = document.getElementById(hash);

      if (!target) {
        router.push(`/#${hash}`);
        return;
      }

      window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    };

    const navigation = sectionLinks.map((link) => ({
      id: `nav-${link.href}`,
      label: link.label,
      group: "Navigate",
      hint: link.href,
      icon: <Hash aria-hidden className="h-4 w-4" />,
      run: () => goTo(link.href.slice(1)),
    }));

    const caseStudies = [
      {
        id: "case-seatrace",
        label: "SeaTrace — case study",
        group: "Projects",
        hint: "AI · SAR",
        icon: <Hash aria-hidden className="h-4 w-4" />,
        run: () => {
          setOpen(false);
          router.push("/work/seatrace");
        },
      },
    ];

    const socials = siteConfig.socials.flatMap((social) =>
      social.href
        ? [
            {
              id: `social-${social.label}`,
              label: `${social.label} — open profile`,
              group: "Elsewhere",
              hint: "External",
              icon: <BrandIcon name={social.label} className="h-4 w-4" />,
              run: () => {
                setOpen(false);
                window.open(social.href as string, "_blank", "noopener,noreferrer");
              },
            },
          ]
        : [],
    );

    const composeUrl = emailComposeUrl;
    const contact = composeUrl
      ? [
          {
            id: "contact-email",
            label: "Email Mohammed Amaan",
            group: "Contact",
            hint: siteConfig.email ?? "",
            icon: <Mail aria-hidden className="h-4 w-4" />,
            run: () => {
              setOpen(false);
              window.open(composeUrl, "_blank", "noopener,noreferrer");
            },
          },
        ]
      : [];

    const utility = [
      {
        id: "back-to-top",
        label: "Back to top",
        group: "Utility",
        hint: "Home",
        icon: <ArrowUp aria-hidden className="h-4 w-4" />,
        run: () => {
          setOpen(false);
          window.setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }, 80);
        },
      },
    ];

    return [...navigation, ...caseStudies, ...contact, ...socials, ...utility];
  }, [router]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.group} ${command.hint ?? ""}`
        .toLowerCase()
        .includes(needle),
    );
  }, [commands, query]);

  const groups = useMemo(() => {
    const result: Array<{
      name: string;
      items: Array<{ command: CommandItem; index: number }>;
    }> = [];

    filtered.forEach((command, index) => {
      const last = result[result.length - 1];
      if (last && last.name === command.group) {
        last.items.push({ command, index });
      } else {
        result.push({ name: command.group, items: [{ command, index }] });
      }
    });

    return result;
  }, [filtered]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        filtered.length === 0 ? 0 : (index + 1) % filtered.length,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        filtered.length === 0
          ? 0
          : (index - 1 + filtered.length) % filtered.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[activeIndex]?.run();
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[110] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close command menu"
            onClick={close}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/70 backdrop-blur-md"
          />

          <motion.div
            data-dialog="true"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-[#0c0e15]/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search aria-hidden className="h-4 w-4 shrink-0 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Jump to a section, link or action…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-list"
                aria-activedescendant={
                  filtered[activeIndex]
                    ? `command-${filtered[activeIndex].id}`
                    : undefined
                }
                className="h-14 w-full bg-transparent text-sm text-fg outline-none placeholder:text-muted/80"
              />
              <kbd className="hidden rounded border border-line bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
                esc
              </kbd>
            </div>

            <div
              id="command-list"
              role="listbox"
              aria-label="Commands"
              className="max-h-[min(52vh,420px)] overflow-y-auto p-2"
            >
              {groups.length === 0 ? (
                <p className="px-3 py-10 text-center text-sm text-muted">
                  No matches for “{query}”.
                </p>
              ) : (
                groups.map((group) => (
                  <div key={group.name} className="mb-1">
                    <p className="px-3 pb-1.5 pt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/80">
                      {group.name}
                    </p>
                    {group.items.map(({ command, index }) => (
                      <button
                        key={command.id}
                        type="button"
                        id={`command-${command.id}`}
                        role="option"
                        aria-selected={index === activeIndex}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={command.run}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                          index === activeIndex
                            ? "bg-white/[0.07] text-fg"
                            : "text-muted hover:bg-white/[0.04] hover:text-fg",
                        )}
                      >
                        <span className="text-muted/80">{command.icon}</span>
                        <span className="min-w-0 flex-1 truncate text-sm">
                          {command.label}
                        </span>
                        {command.hint ? (
                          <span className="hidden shrink-0 font-mono text-[10px] text-muted/80 sm:block">
                            {command.hint}
                          </span>
                        ) : null}
                        {index === activeIndex ? (
                          <CornerDownLeft
                            aria-hidden
                            className="h-3.5 w-3.5 shrink-0 text-muted/80"
                          />
                        ) : null}
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/80">
              <span className="flex items-center gap-1.5">
                <span className="rounded border border-line px-1 py-0.5">↑</span>
                <span className="rounded border border-line px-1 py-0.5">↓</span>
                navigate
              </span>
              <span className="flex items-center gap-1.5">
                <span className="rounded border border-line px-1 py-0.5">↵</span>
                select
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
