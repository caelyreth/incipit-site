---
description: 'Getting around a sheet by keyboard, growing a selection, stepping out of things, and deleting safely.'
---

# Moving, selecting and deleting

You can do everything in Incipit with the mouse, but writing goes faster when your hands stay on the keys. This chapter covers moving the cursor, selecting, and deleting, including a few things that work differently from other apps.

## Moving the cursor

The usual keys work as you’d expect:

| Key                                                                            | Moves                                                      |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| <kbd>⌥</kbd> <kbd>←</kbd>, <kbd>⌥</kbd> <kbd>→</kbd>                           | A word at a time                                           |
| <kbd>⌘</kbd> <kbd>←</kbd>, <kbd>⌘</kbd> <kbd>→</kbd>                           | To the start or end of the line                            |
| <kbd>⌥</kbd> <kbd>↑</kbd>, <kbd>⌥</kbd> <kbd>↓</kbd>                           | A paragraph at a time                                      |
| <kbd>⌘</kbd> <kbd>↑</kbd>, <kbd>⌘</kbd> <kbd>↓</kbd>                           | To the start or end of the sheet                           |
| <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>↑</kbd>, <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>↓</kbd> | To the previous or next heading                            |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>\\</kbd>                                        | To the bracket or quote that matches the one at the cursor |

Hold <kbd>⇧</kbd> with any of them to select as you move. On Windows and Linux, the word, line and sheet keys follow your system’s conventions; all of them are listed, and can be changed, in [Keyboard shortcuts](/docs/keys).

Word movement understands Chinese and Japanese, which don’t put spaces between words: <kbd>⌥</kbd> <kbd>→</kbd> moves by word there too, not by whole sentence.

## Selecting by structure

A sheet has structure: a word sits in a sentence, in a paragraph, perhaps in a list item, in a list, under a heading. Incipit lets you select along that structure.

- **Select all** (<kbd>⌘</kbd> <kbd>A</kbd>) grows the selection one step at a time. The first press selects the smallest thing around the cursor, such as the formula or table cell you’re in; each press after that takes in the next thing outward, until the whole sheet is selected.
- **Expand Selection** (<kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>→</kbd>) grows the selection the same way, and **Shrink Selection** (<kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>←</kbd>) steps it back in.
- **Select line** (<kbd>⌘</kbd> <kbd>L</kbd>) selects the line the cursor is on.
- <kbd>Esc</kbd> drops the selection and returns to a plain cursor.

With the mouse, double-click selects a word. Double-click on a space to select the text or object next to it, within the same line.

## Stepping out, and back

Some things you type into are small containers: a formula, a code span, a pair of brackets, a table cell. When you’ve finished filling one in, you usually want to carry on after it.

- <kbd>Tab</kbd> **leaves** the thing you’re in and puts the cursor just after it.
- <kbd>⇧</kbd> <kbd>Tab</kbd> **goes back** into it.

So you can type `$`, write a formula, press <kbd>Tab</kbd> and keep writing your sentence, without reaching for the arrow keys. In a list item, <kbd>Tab</kbd> still nests the item; in a table, it still moves to the next cell.

When leaving or going back is possible, a small key hint appears just where it would act, so you can see what <kbd>Tab</kbd> will do before you press it. The hints can be turned off under **Guides** in Settings, and **Navigation** chooses which kinds of thing <kbd>Tab</kbd> leaves.

## Deleting

The usual keys delete a character, a word (<kbd>⌥</kbd> <kbd>⌫</kbd>) or back to the start of the line (<kbd>⌘</kbd> <kbd>⌫</kbd>), and <kbd>Delete</kbd> (or <kbd>Fn</kbd> <kbd>⌫</kbd> on a Mac keyboard) does the same forwards.

### Large things take two presses

When <kbd>⌫</kbd> would delete a whole structure in one go, such as a table, a formula or a code block, the first press **marks** it instead: it’s highlighted to show exactly what would go. The second press removes it. Press any other key in between and nothing is lost.

This means you can hold <kbd>⌫</kbd> to clear a sentence without fear of running on into the table above it. Which structures behave this way is set under **Deletion** in Settings.

A picture you’ve selected yourself is the exception: you clearly meant it, so it goes in one press.

### Pairs go together

With **Select a pair before deleting it** on, pressing <kbd>⌫</kbd> into an empty pair of brackets or quotes selects the pair; press again and both sides go. You won’t be left with half a pair.

## Undoing

<kbd>⌘</kbd> <kbd>Z</kbd> takes back the last change, and <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>Z</kbd> puts it back. Typing comes back a burst at a time. See [Help while you type](/docs/typing-help).
