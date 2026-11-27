---
description: Brackets and quotes, typographic symbols, CJK, deleting, scopes and undo.
---

# How typing behaves

Small things happen as you type, each one a switch in Settings. None of them guesses at what you meant: each does one plain thing, the same way every time.

## Brackets and quotes

Typing an opener types its closer, unless a word follows. Typing a closer right before a pair’s closer steps over it, however it was typed. Straight double quotes pair as brackets do. And deleting into a pair selects it whole first; the next press deletes both sides together, so nothing is left stranded.

## Typographic symbols

`...` becomes an ellipsis and `--` a dash while you type. Apostrophes curl, and a full stop or comma written just after a closing quote moves inside it, as printers set it. Turn either off and plain characters stay plain.

## Chinese, Japanese and Korean

On lines written in Chinese, Japanese or Korean, punctuation is full-width; and one space is kept between CJK and Latin text where they meet, so `Incipit是一个写作应用` reads as `Incipit 是一个写作应用`. The word count counts CJK characters on their own, beside the words.

## Deleting a whole thing

Some things are deleted whole rather than a character at a time. Then the first press **arms** the deletion, marking what would go, and the second removes it. Press anything else in between, and nothing is lost.

## Scopes

<kbd>⌘</kbd> <kbd>A</kbd> grows the selection one scope at a time through the structure around the caret, out to the whole sheet. <kbd>Esc</kbd> returns to the caret.

## Spelling and undo

On macOS the system checks spelling and grammar as you type, corrects if you ask it to, and offers inline predictions; <kbd>Tab</kbd> takes one. Undo goes back a burst of typing at a time: what you typed without pausing comes back together.
