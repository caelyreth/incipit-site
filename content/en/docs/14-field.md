---
description: 'The field: how it sets out your sheets, bands and lists, browsing groups, filing by dragging, history, and commands.'
---

# The field

The **field** is the view Incipit opens on and comes back to. It shows your notebook, or whatever part of it you’ve asked to see, set out around a search bar in the middle of the window. It’s where you find things, browse, file, tidy up and start new sheets.

If you’ve used apps with a sidebar of folders and a list of files, the field replaces both. There are no panes to resize and nothing to arrange: you say what you want to see, and the field sets it out.

## The shape of the field

From left to right:

- At the **left edge** is a narrow strip holding the **kept box**, where your saved searches rest as bookmarks, and at its foot the button for **Settings**.
- In the **middle** is the field itself. A band across the centre, the **horizon**, holds the name _Incipit_, the search bar, and the filters around it. Your groups and sheets stand above and below it.
- At the **right edge** is the **desk lane**: the desk, resting while you’re in the field, with the **tray** beneath it. [The desk](/docs/desk) covers both.

The field scrolls up and down as one. When you scroll far enough that the search bar would leave the window, it stays at the top or bottom edge instead, so it’s always within reach. Click it there to bring the field back to its middle.

## Blocks

What stands in the field are **blocks**. A block is either a group, shown with its name, icon and colour and the sheets inside it, or a single sheet on its own.

A group’s block shows:

- its subgroups, as rows you can click to look inside;
- its sheets, each with title, last change, the first lines of text, tags, word count and task progress;
- **N more** at the foot when there are more sheets than fit, and **+ Sheet** to make a new one there.

Sheets are always shown in full, never cut off mid-title. A block is as tall as what it holds.

## Nearness, not order

The field doesn’t show an exact order. It shows **nearness**: what matters most to what you’ve asked stands closest to the search bar, and things further from it matter less. Blocks fill outwards from the middle, above and below.

What “matters most” depends on the **bands** the field is set out in. With an empty search, the field groups things by **activity**:

- **Pinned**: what you’ve pinned, nearest of all;
- **Lately**: what you’ve worked on recently;
- **This month**;
- **Dormant**: what you haven’t touched in a while.

When you search, the bands follow relevance instead: the strongest matches first, then the rest. You can choose the bands yourself with `$bands`: by `activity`, `relevance`, `updated` date, `created` date, or `tag`, which sets sheets out by the tags they share. See [Tags and search](/docs/tags-and-search).

## The field stays still

The field only moves when what it shows actually changes. Open a sheet and come back, and everything is where you left it. Tick a task, and nothing shuffles. When something does change, because you filed a sheet, searched or added a filter, the blocks move smoothly to their new places, so you can follow where things went.

This is deliberate: a view that rearranges itself every time you glance at it is hard to find your way around.

## Lists, when you need an exact order

Sometimes you do want an exact order: the chapters of a book by title, the longest essays first, everything by date. For that, there’s the list.

- **View as List** (<kbd>⌘</kbd> <kbd>L</kbd>) shows the current search as a single list, one row per sheet. Press it again for the field.
- **Always Show as List**, in a group’s menu, makes that group always open as a list.
- Adding a `$sort` filter, such as `$sort:title` or `$sort:-updated`, shows the results as a list in that order.

The list uses the same search, filters and selection as the field; it’s only a different way of laying them out.

## Browsing groups

Click a group’s name to look inside it. The field narrows to that group: its subgroups and sheets now stand on their own, around the search bar, and a filter _Group is …_ appears beside it. Click a subgroup to go deeper.

To go back up, remove the filter with its **×**, or use the history keys:

| Key                                    | Does                                         |
| -------------------------------------- | -------------------------------------------- |
| <kbd>⌘</kbd> <kbd>[</kbd>              | **Back** to what the field showed before     |
| <kbd>⌘</kbd> <kbd>]</kbd>              | **Forward** again                            |
| <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>H</kbd> | **Home**: the whole notebook, with no search |

Searching inside a group searches only that group. Add words or filters while a group is open and the field narrows within it.

## Selecting

- Click a sheet to open it on the desk.
- <kbd>⌘</kbd>-click to select sheets without opening them, one at a time; <kbd>⇧</kbd>-click to select a run.
- With several selected, right-click for actions on all of them: open, move, pin, move to the Trash.

## Filing by dragging

Drag a sheet onto a group to move it there. Drag a group onto another group to nest it. Drag several selected sheets together. While you drag, the field shows where things will land.

Drag a sheet onto the **desk lane** at the right edge to open it on the desk beside what’s already there, without leaving the field.

## The right-click menu

Right-click a sheet or group for everything you can do to it:

- **Open**, **Open Alongside**, **Show in Group**;
- **Duplicate**, **Pin** or **Unpin**, **Move To**;
- for groups: **Rename…**, **Color**, **New Group Inside**, **Always Show as List**;
- **Move to Trash**, and **Delete Immediately…**.

## The Trash

The **Trash** button opens the Trash in the field, where it can be browsed and searched like anything else. Right-click something there to **Put Back** or delete it for good, and use **Empty Trash** (<kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>⌫</kbd>) to clear it. Click the button again to leave.

## Commands from the field

Press <kbd>⌘</kbd> <kbd>K</kbd> and the search bar fills with `>`: the field now lists Incipit’s **commands** instead of sheets, gathered by what they act on, each with its shortcut. Type to narrow them, then click one or press <kbd>Return</kbd> to run it. You can also type `>` into the search bar yourself.

There’s no separate command palette: commands are found the same way sheets are.

## Settings in the field

Settings also open in the field (<kbd>⌘</kbd> <kbd>,</kbd>), as cards in place of your sheets, searchable like everything else. See [Settings and appearance](/docs/settings).

## A new notebook

When a notebook is brand new and nothing has been written yet, the field shows a small card with three suggestions: type to find, write a new sheet, and drag a sheet to file it. It disappears for good as soon as there are words in the notebook.

## Going to the desk

- Click a sheet to open it.
- Click the desk lane at the right edge to go to the desk with whatever is already open.
- Press <kbd>⌘</kbd> <kbd>N</kbd> to write a new sheet.

When you go to the desk, it slides out of its lane to fill the window, and the field steps aside. Press <kbd>Esc</kbd> twice on the desk, or <kbd>⌘</kbd> <kbd>0</kbd>, to come back.
