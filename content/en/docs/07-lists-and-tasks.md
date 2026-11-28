---
description: 'Bulleted and numbered lists, nesting, tasks, and finding what’s still to do.'
---

# Lists and tasks

Lists are where a lot of everyday writing happens: outlines, packing lists, reading lists, the steps of a recipe, the things to do before Friday. Incipit’s lists are simple to start and easy to reshape.

## Starting a list

Begin a line with:

- `-` or `*` and a space, for a **bulleted** list;
- `1.` and a space, for a **numbered** list;
- `- [ ]` and a space, for a **task**.

Or put the cursor in a paragraph and press <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>8</kbd> for a bulleted list or <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>7</kbd> for a numbered one. Select several paragraphs first to turn them all into list items at once.

## Writing in a list

- <kbd>Return</kbd> starts the next item.
- <kbd>Return</kbd> on an empty item leaves the list and goes back to ordinary paragraphs.
- <kbd>⇧</kbd> <kbd>Return</kbd> breaks the line within an item, when an item needs more than one line.

Numbered lists number themselves. Add, remove or move an item and the numbers follow.

## Nesting

Press <kbd>Tab</kbd> at an item to nest it under the one above, and <kbd>⇧</kbd> <kbd>Tab</kbd> to step it back out. Nest as deep as an outline needs. A bulleted list can hold a numbered one and the other way round.

To move an item, with everything nested under it, up or down the list, use <kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↑</kbd> and <kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↓</kbd>. It’s the quickest way to reorder an outline.

## Changing a list’s kind

To turn a bulleted list into a numbered one (or back), select its items and choose the other kind in **Turn Into**, or press the other key. To turn items back into paragraphs, choose **Paragraph**.

## Tasks

A task is a list item with a box. Start one with `- [ ]` and a space, or make any list item a task.

- **Click the box** to tick a task, or press <kbd>⌘</kbd> <kbd>Return</kbd> with the cursor in it. Do either again to untick it.
- A ticked task stays where it is. Nothing is moved or hidden, so a list keeps its shape as you work through it.
- Tasks can nest, like any list item: a task with steps beneath it.

### Seeing progress

A sheet that contains tasks shows a small ring in the field, which fills as tasks are ticked. Hold the pointer over it to see the count, such as _3 of 5 tasks done_.

### Finding what’s left to do

Tasks are written in whatever sheet they belong in: a task about the novel lives in the novel’s notes, not in a separate to-do app. Search brings them together when you need a list:

| Search       | Finds                                         |
| ------------ | --------------------------------------------- |
| `$task`      | Sheets that contain any task                  |
| `$todo`      | Sheets with at least one task not yet done    |
| `$done`      | Sheets with at least one task done            |
| `$todo:call` | Sheets with an open task that mentions “call” |
| `-$todo`     | Sheets with no open tasks                     |

Combine them with anything else: `$todo $in:Work` is everything still to do in your _Work_ group; `$todo $updated:7d` is open tasks in sheets changed this week. Keep a search like that as a bookmark and it’s a to-do list that’s always up to date. See [Tags and search](/docs/tags-and-search).

## A few list habits that work well

- **Draft as an outline.** Write the bones of an essay as a nested list, reorder the points with <kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↑</kbd> and <kbd>↓</kbd>, then turn each item into a paragraph when you’re ready to write it out.
- **One sheet per checklist.** A packing list or a pre-flight checklist kept in its own sheet can be duplicated (<kbd>⌘</kbd> <kbd>D</kbd>) each time you need a fresh copy.
- **Tasks where the work is.** Put the task in the sheet it’s about, then let `$todo` gather them.
