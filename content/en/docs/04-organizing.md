---
description: Groups, tags, the Inbox, pinning, the Trash, and finding anything.
---

# Organizing

## Groups and the Inbox

Groups hold sheets and other groups, nested as deep as you like. Each can carry an icon and a colour. A new sheet goes to the Inbox until you move it, and the Inbox is always there.

**Pin** what you return to; pinned sheets stand first. **Move to Trash** (<kbd>⌘</kbd> <kbd>⌫</kbd>) takes a sheet or a group out of the way, and the Trash keeps it until you empty it.

## Tags

A `#` and a word, anywhere in the text, writes a tag. A sheet collects every tag it writes: there is no separate field to fill in, and deleting the word removes the tag.

## Finding

<kbd>⌘</kbd> <kbd>P</kbd> finds a sheet by its words and goes to it. <kbd>⌘</kbd> <kbd>F</kbd> finds within the sheet in front, marking every match as you type.

Words find words. A `$` starts a **key**, which narrows by something other than words:

| Key                | Finds                                                        |
| ------------------ | ------------------------------------------------------------ |
| `$tag:travel`      | Sheets with a tag; `$tag:none` those with none               |
| `$in:Journal`      | Sheets in a group, or the groups inside it                   |
| `$updated:7d`      | Sheets changed then: `today`, `7d`, `2026-11`, `>2026-01-01` |
| `$words:<100`      | Sheets of a length: `500` at least, `100..500`               |
| `$has:quote`       | Sheets holding a kind of thing                               |
| `$task`            | Sheets with a task; `$todo` open ones, `$done` done ones     |
| `$link:github.com` | Sheets that link to a site                                   |
| `$sort:-updated`   | Changes the order; a `-` turns it                            |

A `-` before a key turns it round: `-$tag:draft` is every sheet without that tag. A search you keep coming back to can be kept as a **bookmark**, and is a click away after that.
