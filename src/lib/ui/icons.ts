import {
  type BookOpen,
  Compass,
  Folder,
  Keyboard,
  LayoutGrid,
  PenLine,
  Search,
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
  'start-here': Compass,
  'writing': PenLine,
  'typing': Type,
  'organizing': Search,
  'field-and-desk': LayoutGrid,
  'keys': Keyboard,
  'notebook': Folder,
}
