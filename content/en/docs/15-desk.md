---
description: 'The desk: columns, splitting a sheet, the switcher, the overview, the tray, typewriter mode and the strip at the foot.'
---

# The desk

The **desk** is where you write. Every sheet you open goes onto it, and stays there until you close it. You decide which sheets are on the desk and in which order; Incipit decides how big each one is and where it sits, so you never have to drag a window edge.

## How the desk is laid out

What the desk looks like depends on how many sheets are open:

- **One sheet** sits in the middle of the window, at a comfortable reading width, with space on either side.
- **Two sheets** share the window, side by side, half each.
- **Three or more** form a row of columns, each a half or a third of the window depending on how wide it is. Scroll sideways to move along the row, or use the keys below. The column under the pointer comes to the front.

The sheet you’re writing in is **in front**. Commands such as Close Sheet, Split Sheet and Export act on the sheet in front.

## Opening and closing

- Click a sheet in the field to open it. If it’s already open, Incipit brings it to the front instead of opening it twice.
- **Open Alongside**, in a sheet’s right-click menu in the field, opens it beside the sheet in front rather than in its place.
- **New Sheet** (<kbd>⌘</kbd> <kbd>N</kbd>) opens a new sheet on the desk.
- **Close Sheet** (<kbd>⌘</kbd> <kbd>W</kbd>) closes the sheet in front. **Close Other Sheets** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>W</kbd>) closes everything else.

Closing only takes a sheet off the desk; it stays in its group, exactly as you left it. When you close the last sheet, Incipit goes back to the field.

## Moving between sheets

| Key                                    | Does                                       |
| -------------------------------------- | ------------------------------------------ |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>]</kbd> | **Next Sheet**: the column to the right    |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>[</kbd> | **Previous Sheet**: the column to the left |
| <kbd>⌘</kbd> <kbd>P</kbd>              | **Go to Sheet**: open the switcher         |

## The switcher

<kbd>⌘</kbd> <kbd>P</kbd> opens the **switcher**: a quick way to reach any sheet without going back to the field. It opens from the corner of the desk, with a search field at the top and lists beneath, each named for why its sheets are there:

- **On the desk**: the sheets already open, numbered in their order, with the one in front marked.
- **Closed lately**: sheets you’ve closed since the window opened, most recent first. Handy for “that sheet I just closed”.
- **Near it in** _a group_: sheets filed next to the one in front, in the same group.
- **Last changed**: everything else, most recently changed first.

Type a few words and the lists narrow to the sheets that hold them, each with the line that matched.

Use <kbd>↑</kbd> and <kbd>↓</kbd> to choose, then:

- <kbd>Return</kbd> to **go** to it: brought to the front if it’s open, otherwise opened in place of the sheet in front;
- <kbd>⌘</kbd> <kbd>Return</kbd> to open it **beside** the sheet in front;
- <kbd>Esc</kbd> to close the switcher.

While the switcher is open, the rest of the desk is dimmed and waits for you, so a stray click or pointer movement can’t change which sheet is in front.

## The overview

In the bottom corner of the desk is a small **overview**: one cell per column, with the part of the row currently in view outlined. Click a cell to go to that column, or drag across the overview to scroll the row. It’s most useful with four or five sheets open, when they don’t all fit in the window at once.

## Splitting a sheet

**Split Sheet** (<kbd>⌘</kbd> <kbd>\\</kbd>) opens the sheet in front a second time, in a new column beside it. It’s the same sheet, not a copy: type in either column and the other shows it straight away. Each column has its own cursor, its own scroll position and its own Find.

Splitting is useful for long pieces: keep the opening in view while you write the ending, or the outline beside the chapter it plans. Close one of the columns (<kbd>⌘</kbd> <kbd>W</kbd>) when you’re done; the sheet stays open in the other.

## The desk lane, from the field

When you go back to the field, the desk doesn’t disappear. It rests in a narrow **lane** at the right edge of the window, showing a sliver of what’s open, labelled with how many sheets are on it. Click it to go back to writing.

Drag a sheet from the field onto the lane to open it on the desk beside the sheet in front, without leaving the field. This is a quick way to gather a few sheets to work on together.

## The tray

Beneath the desk in its lane sits the **tray**. It’s for setting sheets aside for a moment, typically while you tidy up:

- Drag sheets into the tray from anywhere in the field. They leave the field while they’re in the tray, so what’s left is easier to sort through.
- Go to the group where they belong and drag them out of the tray onto it, one at a time or all together.
- Or drop the whole tray onto the desk lane to open everything in it.
- **Empty Tray** puts every sheet still in it back where it came from.

The tray is temporary by design. It empties when you quit Incipit, and everything in it goes back to where it was. Nothing is lost by leaving a sheet in the tray.

## The strip at the foot

Along the bottom of the sheet in front runs a slim strip of tools: insert a picture or a table, Turn Into, the formats, and Typewriter mode, with the word and character counts at the right. Find takes its place while it’s open. See [Formatting without the signs](/docs/formatting).

## Typewriter mode

**Typewriter mode** (<kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>T</kbd>) keeps the line you’re writing near the middle of the window. Instead of your eyes drifting down the page as you write, the page moves up beneath them, and your eyes stay in one place. Many people find it easier to keep going this way in a long session.

Turn it on and off from the strip at the foot of the sheet, with its key, or in Settings.

## Find

<kbd>⌘</kbd> <kbd>F</kbd> finds within the sheet in front: see [Help while you type](/docs/typing-help). To find across all sheets, use the field’s search bar or the switcher.

## Leaving the desk

Press <kbd>Esc</kbd> twice, or <kbd>⌘</kbd> <kbd>0</kbd> (**Show Field**), to go back to the field. The desk slides back into its lane, with everything still open, ready when you return.

## When Incipit opens again

The desk is remembered. Quit Incipit with three sheets open, one of them split, and they’re all there, in the same order, the next time you open it.
