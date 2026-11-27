---
description: Blocks, marks and notation, formulas, tables and pictures.
---

# Writing

Incipit writes Markdown, and shapes it as you type. A heading looks like a heading the moment you have typed its `#`; a phrase between asterisks turns italic as you close them. What you typed stays what is stored: the shape is how it reads, never a second copy of it.

## Blocks

Each paragraph is a block, and a few characters at the start of a line make it another kind.

| Type at a line’s start        | You get                                             |
| ----------------------------- | --------------------------------------------------- |
| `#` to `######`, then a space | A heading, from the largest to the smallest         |
| `-` or `*`, then a space      | A list item                                         |
| `1.` then a space             | A numbered item                                     |
| `- [ ]` then a space          | A task; `- [x]` is one already done                 |
| `>` then a space              | A quote                                             |
| ` ``` `                       | A code block; name its language after the backticks |
| `---` on its own line         | A divider                                           |
| `$$`                          | A block of mathematics                              |

## Marks

Within a line, marks set words apart: `*emphasis*`, `**strong**`, `` `code` ``, `~~struck~~`. Underscores work as asterisks do.

You choose whether the marks stay in sight. **Shown**, the asterisks stay, dimmed, around what they mark; **Hidden**, only the formatting shows. Either way it looks the same wherever the caret is: nothing restyles itself as you move through the line. The walkthrough asks once; Settings keeps the choice.

## Formulas

Between single dollar signs, a formula sits in the line: `$e^{i\pi} + 1 = 0$`. Between double ones, on lines of their own, it is set as a display. Write it in TeX or in Typst; Incipit sets either.

::aside
Formulas are set in New Computer Modern Math, the face TeX itself is known for.
::

## Tables and pictures

A table is written as Markdown writes one, with pipes between the cells and a line of dashes under the head, and Incipit shapes it as a table. A picture can stand as a figure, with a caption beneath it.
