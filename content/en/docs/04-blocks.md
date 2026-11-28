---
description: 'Paragraphs, headings, lists, quotes, code, maths, tables, pictures and dividers, and how to turn one into another.'
---

# The page, block by block

A sheet is made of **blocks**, stacked one after another down the page. Every paragraph is a block. So is every heading, list, quote, code block, table, picture and formula set on its own line. Knowing this makes a lot of Incipit easier to understand: most commands act on the block you’re in, and many keys move you from one block to the next.

## The kinds of block

| Block      | What it’s for                                                     |
| ---------- | ----------------------------------------------------------------- |
| Paragraph  | Ordinary text. Every new line starts as one.                      |
| Heading    | A title or section heading, in levels from largest to smallest.   |
| List       | Bulleted or numbered items, which can nest, and tasks with a box. |
| Quote      | A passage set apart, usually someone else’s words.                |
| Code block | Code or any text that should keep its exact spacing.              |
| Math block | A formula set on its own line, in TeX or Typst.                   |
| Table      | Rows and columns of cells.                                        |
| Figure     | A picture, with an optional caption.                              |
| Divider    | A line across the page between sections.                          |

Each of these has its own chapter or section in this guide. This chapter is about how blocks behave in general.

## New blocks and new lines

- <kbd>Return</kbd> ends the block you’re in and starts a new one below. In a list, it starts a new item; in a code block, a new line of code.
- <kbd>⇧</kbd> <kbd>Return</kbd> breaks the line without starting a new block. Use it for the lines of a poem or an address, where each line belongs to the same paragraph.

A heading ends when you press <kbd>Return</kbd>: the next line is a paragraph again.

## Making a block

There are three ways to make a block of a particular kind. Use whichever suits the moment.

1. **Type it.** Begin a line with `#` and a space for a heading, `-` and a space for a list, `>` and a space for a quote, and so on. [Typing shapes the page](/docs/typing-shortcuts) has the full list.
2. **Turn it into.** With the cursor in a block, open **Turn Into** and pick the kind you want. Turn Into lives in the formatting bar and in the strip at the foot of the sheet, both described in [Formatting without the signs](/docs/formatting).
3. **Use a key.** Some kinds have their own shortcut:

| Turn the block into | Key                                                    |
| ------------------- | ------------------------------------------------------ |
| Paragraph           | <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>0</kbd>                 |
| Heading 1, 2 or 3   | <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>1</kbd> to <kbd>3</kbd> |
| Bulleted list       | <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>8</kbd>                 |
| Numbered list       | <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>7</kbd>                 |

Turn Into works on several blocks at once, too: select across them first, and they all change together. Turning a block back into a paragraph keeps its words; only its kind changes.

## Headings and the shape of a sheet

Headings do two jobs. They break a long sheet into sections, and the first one names the sheet.

You can move through a sheet by its headings:

- <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>↑</kbd> goes to the previous heading.
- <kbd>⌥</kbd> <kbd>⌘</kbd> <kbd>↓</kbd> goes to the next heading.

In a long draft this is the quickest way to get from one section to another without scrolling.

Search can look in headings only, too: `$heading:` followed by a word finds the sheets with that word in a heading. See [Tags and search](/docs/tags-and-search).

## Moving blocks

To move a block up or down the sheet without cutting and pasting:

- <kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↑</kbd> moves it up.
- <kbd>⌥</kbd> <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>↓</kbd> moves it down.

Select several blocks first to move them together. This is handy for reordering list items, swapping paragraphs, or shuffling the sections of an outline.

## Quotes

Begin a line with `>` and a space, or choose **Quote** in Turn Into, to set a passage apart. Quote works as a switch: choose it again in Turn Into to take the block back out of the quote.

## Dividers

Type `---` on a line of its own and press <kbd>Return</kbd>, and a divider is drawn across the page. Use one to mark a break in a long piece: a change of scene, a pause between sections.

## Copying and pasting

Copying a stretch of a sheet copies its blocks as they are, so pasting into another sheet keeps the headings, lists and formatting. Paste into another app and it receives the text written out as Markdown, so headings and lists survive the trip into a plain text editor or an email.

Pasting _into_ Incipit works the other way round. Markdown you paste becomes real headings, lists, emphasis, tables and pictures as it arrives, and text copied from a web page keeps its structure too. That makes it easy to bring in notes from elsewhere.

## Where to go next

- [Typing shapes the page](/docs/typing-shortcuts): every shortcut you can type to make a block or format a word.
- [Formatting without the signs](/docs/formatting): the formatting bar and Turn Into.
- [Lists and tasks](/docs/lists-and-tasks), [Tables](/docs/tables), [Pictures](/docs/pictures), [Formulas and code](/docs/formulas-and-code): each kind of block in depth.
