import {
  Bold,
  type BookOpen,
  Columns2,
  Compass,
  FileOutput,
  Folder,
  FolderTree,
  Hash,
  Image,
  Keyboard,
  LayoutGrid,
  ListChecks,
  RefreshCw,
  Rows3,
  Search,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  Table2,
  TextCursor,
  Type,
} from '@lucide/svelte'

import type { Platform } from '#lib/release/platforms.ts'

import LinuxIcon from './icons/linux.svelte'
import MacosIcon from './icons/macos.svelte'
import WindowsIcon from './icons/windows.svelte'

export const platformIcons = {
  macos: MacosIcon,
  windows: WindowsIcon,
  linux: LinuxIcon,
} as const satisfies Record<Platform, typeof MacosIcon>

export const chapterIcons: Record<string, typeof BookOpen> = {
  'welcome': Compass,
  'first-sheet': Sparkles,
  'sheets-and-groups': FolderTree,
  'blocks': Rows3,
  'typing-shortcuts': Hash,
  'formatting': Bold,
  'lists-and-tasks': ListChecks,
  'tables': Table2,
  'pictures': Image,
  'formulas-and-code': Sigma,
  'typing-help': Type,
  'moving-and-selecting': TextCursor,
  'tags-and-search': Search,
  'field': LayoutGrid,
  'desk': Columns2,
  'settings': SlidersHorizontal,
  'keys': Keyboard,
  'notebook': Folder,
  'export': FileOutput,
  'updates': RefreshCw,
}
