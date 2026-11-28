---
description: 'The shorthand you can type to make headings, lists, bold, tables and more, and how the formatting signs are shown.'
---

# Typing shapes the page

Many writers already know a shorthand for formatting plain text: a `#` for a heading, asterisks around a word for emphasis, a `-` for a list item. It comes from Markdown, and it’s quick because your hands never leave the keys.

Incipit understands this shorthand as you type. The moment a line or a phrase is complete, it takes the shape you spelled: the heading becomes a heading, the starred word becomes italic.

## Shortcuts, not a file format

This is worth being clear about, because it’s where Incipit differs from a Markdown editor.

In a Markdown editor, the file _is_ the text you typed, asterisks and all; the formatting is drawn on top. In Incipit, the shorthand is only a way of _asking_ for something. Type `**late**` and what Incipit keeps is the word _late_, marked as strong. Type a row between pipes and press <kbd>Return</kbd>, and what Incipit keeps is a table, with cells you can move between, columns you can align and rows you can add.

A few things follow from that:

- **The page stays tidy.** A table is a table, not a grid of pipes and dashes to keep lined up by hand.
- **You can format without the shorthand.** Keys, the formatting bar and Turn Into produce exactly the same result. Use whatever is quicker in the moment.
- **Markdown is always available when you want it.** Copying a passage puts Markdown on the clipboard for other apps, pasting Markdown in turns it into the real thing, and [Export](/docs/export) writes whole sheets and groups as Markdown files.

## Starting a line

Type these at the very start of a line. Most take effect on the space that follows; a few take effect when you press <kbd>Return</kbd>.

| Type                                        | And you get                                                                |
| ------------------------------------------- | -------------------------------------------------------------------------- |
| `#` and a space                             | A heading. Use `##`, `###` and so on for smaller ones: one level per `#`.  |
| `-` or `*` and a space                      | A bulleted list item.                                                      |
| `1.` and a space                            | A numbered list item.                                                      |
| `- [ ]` and a space                         | A task, with a box to tick.                                                |
| `>` and a space                             | A quote.                                                                   |
| ` ``` ` then <kbd>Return</kbd>              | A code block. Name its language after the backticks, as in ` ```python `.  |
| `$$` then <kbd>Return</kbd>                 | A math block.                                                              |
| `---` then <kbd>Return</kbd>                | A divider across the page.                                                 |
| A row between pipes, then <kbd>Return</kbd> | A table, with that row as its header. For example `\| Day \| Distance \|`. |

## Inside a line

These format a stretch of words. Type the opening sign, the words, then the closing sign; the format takes effect as you close it.

| Type                 | And you get                |
| -------------------- | -------------------------- |
| `*soft*`             | _Emphasis_ (italic)        |
| `**firm**`           | **Strong** (bold)          |
| `_soft_`, `__firm__` | The same, with underscores |
| `` `code` ``         | `Code`                     |
| `~~gone~~`           | ~~Strikethrough~~          |
| `$x^2$`              | A formula in the line      |
| `#word`              | A tag                      |

Tags and formulas have their own chapters: [Tags and search](/docs/tags-and-search) and [Formulas and code](/docs/formulas-and-code).

## Seeing the signs, or not

Once a phrase is formatted, what should happen to the asterisks around it? Incipit offers two answers, and you choose one in Settings under **Editor › Notation**, or in the walkthrough when you first open the app.

- **Shown.** The signs stay on the page, dimmed, beside the words they format: `**firm**` reads as a bold _firm_ with faint asterisks around it. You can always see how a passage is formatted, and change it by editing the signs.
- **Hidden.** The signs step out of the way and only the formatting shows. The page reads like a finished document.

Whichever you choose, the page looks the same wherever the cursor is. Incipit doesn’t reveal the signs on the line you’re editing and hide them elsewhere, because text that changes shape as the cursor passes through it is distracting to write in. What you see is what’s there, all the time.

With signs shown, there’s one more choice: **Spell emphasis with underscores** shows `_soft_` and `__firm__` instead of asterisks, if that’s what your eye is used to.

## Turning shortcuts on and off

Each kind of shortcut can be switched off on its own in **Settings › Editor › Markdown**: asterisks, underscores, headings, lists, quotes, code, maths, strikethrough, dividers and tables. Turn off the ones that get in your way. For example, if you often start lines with a hyphen that shouldn’t become a list, switch off **Lists**. The rest keep working.

Switching a shortcut off doesn’t remove anything you’ve already written; it only stops that shorthand from taking effect from now on. The same formatting is still there in Turn Into and the formatting bar.

## When you want the characters themselves

Sometimes you want a literal `#` at the start of a line, or a pair of asterisks that should stay asterisks. A few ways to get them:

- **Undo straight away.** Press <kbd>⌘</kbd> <kbd>Z</kbd> right after a shortcut takes effect, and you get back exactly what you typed.
- **Type it in a different order.** Shortcuts only fire at the start of a line, or when a closing sign completes a pair. A `#` typed in the middle of a sentence followed by a space is just a `#`.
- **Switch that shortcut off** in Settings, as above.
- **Use a code span or block.** Inside code, nothing is interpreted: what you type is what you get.

## Where to go next

- [Formatting without the signs](/docs/formatting): the formatting bar, Turn Into, and the keys for each format.
- [Help while you type](/docs/typing-help): closing brackets, typographic dashes and the rest.
