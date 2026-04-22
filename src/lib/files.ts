import type { ComponentType } from "react";
import { TsIcon, MdIcon } from "@/components/icons";

export type BufferId = "alpha" | "me" | "projects" | "contact" | "readme";

export type FileNode = {
  id: BufferId;
  name: string;
  Icon: ComponentType<{ size?: number }>;
  lang: string;
};

export const FILES: FileNode[] = [
  { id: "readme",   name: "README.md",   Icon: MdIcon, lang: "markdown"   },
  { id: "me",       name: "me.ts",       Icon: TsIcon, lang: "typescript" },
  { id: "projects", name: "projects.ts", Icon: TsIcon, lang: "typescript" },
  { id: "contact",  name: "contact.md",  Icon: MdIcon, lang: "markdown"   },
];
