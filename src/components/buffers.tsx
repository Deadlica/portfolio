"use client";

import type { ReactNode } from "react";
import { S, Str, Link } from "./syntax";
import { MailIcon, GithubIcon, LinkedinIcon } from "./icons";
import { projects, type Project } from "@/lib/projects";

export function renderMe(): ReactNode[] {
  return [
    <><span style={S.comment}>{"// ~/code/portfolio/me.ts"}</span></>,
    "",
    <><span style={S.kw}>const</span> <span style={S.fn}>me</span> <span style={S.punct}>=</span> <span style={S.punct}>{"{"}</span></>,
    <>{"  "}<span style={S.prop}>name</span><span style={S.punct}>:</span> <Str>Samuel</Str><span style={S.punct}>,</span></>,
    <>{"  "}<span style={S.prop}>role</span><span style={S.punct}>:</span> <Str>Software Engineer</Str><span style={S.punct}>,</span></>,
    <>{"  "}<span style={S.prop}>now</span><span style={S.punct}>:</span> <Str>Radio Software Engineer @ Ericsson</Str><span style={S.punct}>,</span></>,
    <>{"  "}<span style={S.prop}>stack</span><span style={S.punct}>:</span> <span style={S.punct}>[</span><Str>C++</Str><span style={S.punct}>,</span> <Str>CUDA</Str><span style={S.punct}>,</span> <Str>Python</Str><span style={S.punct}>,</span> <Str>Java</Str><span style={S.punct}>,</span> <Str>TypeScript</Str><span style={S.punct}>]</span><span style={S.punct}>,</span></>,
    <>{"  "}<span style={S.prop}>parallel</span><span style={S.punct}>:</span> <span style={S.punct}>[</span><Str>OpenMP</Str><span style={S.punct}>,</span> <Str>MPI</Str><span style={S.punct}>,</span> <Str>CUDA</Str><span style={S.punct}>]</span><span style={S.punct}>,</span></>,
    <>{"  "}<span style={S.prop}>focus</span><span style={S.punct}>:</span> <Str>Systems, performance, and the web</Str><span style={S.punct}>,</span></>,
    <><span style={S.punct}>{"}"}</span><span style={S.punct}>;</span></>,
    "",
    <><span style={S.comment}>{"// Press : or Ctrl+K for commands."}</span></>,
  ];
}

export function renderProjects(onOpen: (p: Project) => void): ReactNode[] {
  const lines: ReactNode[] = [
    <><span style={S.comment}>{"// selected work — click a project to open"}</span></>,
    "",
    <><span style={S.kw}>export const</span> <span style={S.fn}>projects</span> <span style={S.punct}>=</span> <span style={S.punct}>[</span></>,
  ];
  projects.forEach((p, i) => {
    lines.push(
      <>
        {"  "}<span style={S.punct}>{"{ "}</span>
        <button
          onClick={() => onOpen(p)}
          className="text-left hover:bg-[color:var(--cursor-line)] rounded px-1 -mx-1 cursor-pointer transition-colors"
        >
          <span style={S.prop}>title</span><span style={S.punct}>:</span> <Str>{p.title}</Str><span style={S.punct}>,</span>{" "}
          <span style={S.prop}>tech</span><span style={S.punct}>:</span> <span style={S.punct}>[</span>
          {p.tech.map((t, j) => (
            <span key={t}>
              <Str>{t}</Str>
              {j < p.tech.length - 1 && <span style={S.punct}>, </span>}
            </span>
          ))}
          <span style={S.punct}>]</span>
        </button>
        <span style={S.punct}>{" }"}</span>
        {i < projects.length - 1 && <span style={S.punct}>,</span>}{" "}
        <span style={S.comment}>{`// ${p.blurb}`}</span>
      </>,
    );
  });
  lines.push(<><span style={S.punct}>]</span><span style={S.punct}>;</span></>);
  return lines;
}

export function renderContact(): ReactNode[] {
  return [
    <><span style={S.heading}># Contact</span></>,
    "",
    <><span style={S.comment}>{"> The best ways to reach me."}</span></>,
    "",
    <span key="email" className="inline-flex items-center gap-2">
      <MailIcon size={14} style={{ color: "var(--syn-cyan)" }} />
      email: <Link href="mailto:samuelgreenberg00@gmail.com">samuelgreenberg00@gmail.com</Link>
    </span>,
    <span key="github" className="inline-flex items-center gap-2">
      <GithubIcon size={14} style={{ color: "var(--foreground)" }} />
      github: <Link href="https://github.com/deadlica">github.com/deadlica</Link>
    </span>,
    <span key="linkedin" className="inline-flex items-center gap-2">
      <LinkedinIcon size={14} style={{ color: "#0a66c2" }} />
      linkedin: <Link href="https://www.linkedin.com/in/samuel-greenberg-465313175/">linkedin.com/in/samuel-greenberg</Link>
    </span>,
  ];
}

export function renderReadme(): ReactNode[] {
  return [
    <><span style={S.heading}># portfolio</span></>,
    "",
    <><span style={S.heading}>## Keybinds</span></>,
    <>- <span style={S.orange}>:</span> or <span style={S.orange}>Ctrl+K</span> — open command palette</>,
    <>- <span style={S.orange}>Shift+L</span> / <span style={S.orange}>Shift+H</span> — next / previous tab</>,
    <>- <span style={S.orange}>Alt+N</span> — toggle file tree</>,
    <>- <span style={S.orange}>Ctrl+H</span> — back to start screen</>,
    <>- <span style={S.orange}>Esc</span> — close palette / modal</>,
    "",
    <><span style={S.heading}>## On the start screen</span></>,
    <>- <span style={S.orange}>r</span> · <span style={S.orange}>a</span> · <span style={S.orange}>p</span> · <span style={S.orange}>c</span> — jump to README / about / projects / contact</>,
    "",
    <><span style={S.heading}>## In projects.ts</span></>,
    <>- type to filter · <span style={S.orange}>j</span>/<span style={S.orange}>k</span> navigate · <span style={S.orange}>↵</span> open</>,
    "",
    <><span style={S.heading}>## In the command palette</span></>,
    <>- <span style={S.orange}>↑/↓</span> or <span style={S.orange}>Ctrl+n/p</span> — move · <span style={S.orange}>↵</span> run · <span style={S.orange}>Esc</span> close</>,
    "",
    <><span style={S.heading}>## Files</span></>,
    <>- <span style={S.fn}>me.ts</span> — about</>,
    <>- <span style={S.fn}>projects.ts</span> — selected work</>,
    <>- <span style={S.fn}>contact.md</span> — how to reach me</>,
  ];
}
