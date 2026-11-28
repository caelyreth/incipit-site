---
description: 'Exporting a sheet or a group as Markdown or PDF, front matter, pictures, and where the files go.'
---

# Export

Your writing isn’t locked in. **Export** writes any sheet, or a whole group of them, as files that other apps can read: **Markdown** to keep working on the words elsewhere, or **PDF** to share or print them as they read.

## Exporting

1. Choose what to export:
   - on the desk, the **sheet in front**;
   - in the field, the **selected sheet or group**. A group is exported with everything inside it, subgroups included.
2. Press <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>E</kbd>, or choose **Export…** from the File menu or the right-click menu.
3. In the export window, choose a **format**, set the **options**, and choose **where to export**.
4. Check the list of files it will write, then click **Export**.

A notice says when it’s done. A large group can take a moment; while an export is running, Incipit asks you to wait before closing the window.

## Markdown

Markdown keeps the words, to edit in another app. Each sheet becomes one `.md` file named after its title, and groups become folders, so the structure of your notebook comes out as a tree of folders and files.

Inside, everything is written in plain, widely understood Markdown: headings with `#`, emphasis with asterisks, lists, tasks, quotes, code blocks with their language, tables, and formulas between `$` signs.

### Front matter

Turn on **Front Matter** and each file begins with a short header holding the sheet’s title, dates and tags:

```yaml
---
title: A walk by the harbour
created: 2026-11-24T08:12:40+09:00
updated: 2026-11-27T21:05:13+09:00
tags:
  - walks
  - harbour
---
```

Obsidian, most static site generators and many other tools read this header, so your tags and dates come along.

### Pictures

Pictures are copied into an `assets` folder beside the sheets, and each sheet links to its pictures there, so the folder opens correctly in other Markdown apps. A picture used in several sheets is copied once. The export window shows each picture with its dimensions and size.

## PDF

PDF keeps each sheet as it reads: its typeface, headings, tables, formulas, code and pictures, laid out on pages ready to print or send. Each sheet becomes one PDF, with its pictures inside it; groups still become folders. Front matter doesn’t apply to PDF.

## Where the files go

You choose a folder with **Choose Folder…**. Nothing in that folder is overwritten: if a file with the same name is already there, the new one is written beside it with a number added, such as `Notes 2.md`, and the export window marks it as **Renamed** before you start, so there are no surprises.

## Exporting regularly

Export is also a good way to keep an extra copy of your writing in a form that doesn’t need Incipit to read. Every so often, export your groups as Markdown with front matter to a folder your backup tool covers. Should you ever need it, it’s all there, in plain text.
