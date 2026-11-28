---
description: 'Where your notebook lives, how changes are kept, automatic backups, restoring one, moving the notebook, and what to do when something goes wrong.'
---

# Your notebook, kept safe

Everything you write in Incipit lives in one place: your **notebook**, a folder on your own computer. This chapter explains what’s in it, how Incipit keeps it safe, and what happens in the rare moments when something goes wrong.

## A folder of your own

You choose the notebook’s folder the first time Incipit opens. It holds:

- your sheets and groups;
- the pictures in your sheets;
- the automatic backups.

The folder is yours. Back it up with the rest of your files, keep it in a folder your sync tool looks after, or move it to a new computer. Please don’t edit what’s inside by hand, though: use Incipit to change your writing, and [Export](/docs/export) to get it out in a form other apps can read.

To see where the folder is, or to choose a different one, look under **Notebook Folder** in Settings. Choosing a new folder takes effect the next time Incipit starts.

## Saving

There is nothing to save. Every change is written to the notebook as you work, a moment after you make it. Close a sheet, quit the app or switch off the computer, and what you wrote is there next time.

If Incipit ever can’t write a change, for instance because the disk is full or a drive was unplugged, it says so with a notice, **Changes aren’t saved yet**, and a **Retry Now** button. Fix the cause and retry; your changes are held until they can be written. If you try to quit while changes are still waiting, Incipit asks before it lets them go.

## Automatic backups

Incipit backs up your notebook on its own, into the notebook folder. Each backup is **checked after it’s made**: Incipit reads it back and makes sure it’s complete and sound before keeping it. Only backups that pass are kept, so every backup you have is one you can rely on.

Settings shows how many verified backups are kept under **Automatic Backups**.

Automatic backups protect against damage and mistakes, but they live in the same folder as your notebook. Keep a copy somewhere else too, with your usual backup tool, so a lost or broken disk doesn’t take both.

## Restoring a backup

To go back to an earlier state of your whole notebook:

- **Restore Latest Backup…** restores the most recent verified backup.
- **Restore Backup…** lets you choose an earlier one. Incipit shows its date and size before you confirm.

Before restoring, Incipit sets your current notebook aside in **Recovery**, so even a restore can be undone if you change your mind.

Restoring replaces the whole notebook. To bring back a single sheet you deleted, look in the Trash first: if you haven’t emptied it, **Put Back** is quicker and leaves everything else as it is.

## When something goes wrong

Incipit is built to fail safely and to tell you what it did. Here’s what you might see, and what it means.

**The notebook was restored from its latest backup.** When Incipit opened your notebook, it found it damaged, for instance after a power cut at a bad moment. It restored the latest verified backup automatically and kept the damaged copy aside. You may have lost the last few changes before the problem.

**The notebook was damaged** and no backup could be read. Incipit starts with an empty notebook rather than refusing to open, and keeps the damaged copy, untouched, in the folder. Write to [incipit@elm.fm](mailto:incipit@elm.fm) if this ever happens: it shouldn’t, and the damaged copy may still be recoverable.

**Your notebook isn’t where it was.** The folder has been moved, renamed or deleted, or it’s on a drive that isn’t connected. Incipit doesn’t make a new notebook in its place. Plug the drive back in or put the folder back, and choose **Look Again**. Or choose another folder, or **Start a New Notebook**.

**The notebook is open in another Incipit window.** A notebook can only be open once at a time, so that two copies of the app never write over each other. Close the other one first.

**A sheet was left closed.** Incipit quit unexpectedly while opening a particular sheet. To be safe, that sheet wasn’t opened again automatically this time. It’s still in your notebook; open it when you’re ready.

**Search index repaired.** The search index, which Incipit keeps to make searching quick, was damaged and has been rebuilt from your notebook. Nothing you wrote was affected.

**Settings were reset.** Incipit couldn’t read its saved preferences and started with the defaults. Your notebook is unchanged.

## Using more than one computer

There’s no sync service built in. To use your notebook on two computers:

1. Keep the notebook folder somewhere both can reach, such as a folder your sync tool looks after, or carry it on a drive.
2. Open it on **one computer at a time**. Quit Incipit on one before opening it on the other.
3. Let your sync tool finish copying before you open the notebook on the second computer.

Settings stay with each computer, so each can have its own theme and font size.

## Moving to a new computer

Copy the whole notebook folder to the new computer, install Incipit there, and choose that folder when the walkthrough asks where your notebook is. Incipit opens it as it is.
