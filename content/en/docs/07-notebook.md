---
description: Where the notebook lives, how it is kept safe, and taking your writing out.
---

# Your notebook

## A folder of your own

Your notebook is a folder on this computer: yours to back up, sync or move. The walkthrough offers a place for it, or lets you choose one; if there is already a notebook there, Incipit opens it as it is. Inside is one SQLite database, which Incipit writes to as you type. There is nothing to save, and nothing leaves the computer.

## Kept safe

Incipit backs the notebook up on its own and **verifies** each backup before it keeps it; Settings shows how many it has. If the database is ever found damaged, it is restored from the latest backup and the damaged copy is kept aside. You can also restore any backup yourself; the current database is kept in Recovery first.

If the app stops while a sheet is open, the sheet is recovered as it was when you open it again.

::aside
If the folder has moved, or is on a drive that isn’t connected, Incipit says so and makes nothing in its place.
::

## Taking it out

**Export** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd>) writes a sheet or a whole group to a folder:

- **Markdown** keeps the words to edit elsewhere. With **front matter**, each file starts with its title, dates and tags as YAML, as Obsidian and static site generators read them.
- **PDF** keeps each sheet as it reads, paginated, to share or print.
