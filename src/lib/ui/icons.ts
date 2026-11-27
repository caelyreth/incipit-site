import {
  AppWindow,
  type BookOpen,
  Compass,
  Folder,
  Keyboard,
  Laptop,
  LayoutGrid,
  PenLine,
  Search,
  Terminal,
  Type,
} from '@lucide/svelte'

import type { Platform } from '#lib/release/platforms.ts'

export const platformIcons = {
  macos: Laptop,
  windows: AppWindow,
  linux: Terminal,
} as const satisfies Record<Platform, typeof Laptop>

export const chapterIcons: Record<string, typeof BookOpen> = {
  'start-here': Compass,
  'writing': PenLine,
  'typing': Type,
  'organizing': Search,
  'field-and-desk': LayoutGrid,
  'keys': Keyboard,
  'notebook': Folder,
}
