# Questions

## Is Incipit free?

Yes, and it stays that way. Incipit is free software under the AGPL-3.0: you can use it, read its source, change it and share it. There is no paid tier and no feature waiting behind a purchase. If you’d like to support the work, [donations](/donate) help, but they don’t unlock anything.

## Who makes it?

One person, me, working on it independently. That shapes a few things: there is no company behind it collecting data, no growth target to hit, and replies to email come from the person who wrote the code.

## Is it a Markdown editor?

Not quite, and the difference matters. You can type the way Markdown taught many of us to type: `#` and a space for a heading, `**` around a word for bold, a row between pipes for a table. Incipit reads those as typing shortcuts and turns them into the real thing on the page.

What Incipit keeps, though, is the page itself: its headings, lists, tables, formulas and pictures. It isn’t a folder of `.md` files. When you want Markdown, **Export** writes it out, cleanly, whenever you ask. Pasting Markdown in works too.

## Where is my writing kept?

In a notebook folder on your computer, which you choose the first time Incipit opens. Your sheets, the pictures in them and the automatic backups all live there. Nothing is sent anywhere: there’s no account and no server with a copy. The only things Incipit downloads are its own updates and any typeface you choose to download in Settings.

## Can I take my writing elsewhere?

Any time. **Export** writes a single sheet or a whole group as Markdown files, with each sheet’s title, dates and tags at the top if you want them (the way Obsidian and most static site generators expect), or as PDF, laid out as it reads, ready to share or print. Pictures come along with the Markdown.

## Can I use it on more than one computer?

There is no sync service. The notebook is a folder, so you can keep it in a folder your own sync tool looks after, copy it to a USB drive, or move it to another machine. Open it on one computer at a time, and let your sync tool finish before you open it somewhere else. If the folder is already open in Incipit, a second copy of the app will tell you so rather than open it twice.

## Is there a version for phones or the web?

No. Incipit is a desktop app for macOS, Windows and Linux, and that is where the effort goes for now.

## Which systems does it run on?

macOS on Apple silicon and Intel, Windows on x64 and ARM, and Linux on x86-64 and ARM64. Everything works the same everywhere, with one exception: spelling and grammar checking, autocorrect and inline predictions come from macOS itself, so they’re only on a Mac.

## How does it update?

By itself, if you let it. Incipit checks once a day, downloads an update quietly and asks you to restart when it’s ready. Every update is signed, and the signature is checked before anything is installed. You can turn automatic checks and downloads off, and choose between finished releases and earlier previews. If you installed it with your Linux package manager, that manager handles updates instead.

## Is it ready for my writing?

It’s the first public alpha, so honestly: use it, but keep copies of anything that matters. Incipit already backs up your notebook on its own and checks each backup before keeping it, and it can restore one in a click. Still, an alpha is where the rough edges turn up, and I’d rather you found them with a spare copy in hand.

## Does it handle Chinese, Japanese and Korean?

Yes, carefully. Lines written in Chinese, Japanese or Korean get full-width punctuation, a space is kept where they meet Latin text, word counts count CJK characters separately, and search understands CJK text without spaces. The app itself is translated into Japanese and both Simplified and Traditional Chinese, and Settings can download Noto typefaces in the glyph forms for Simplified and Traditional Chinese, Hong Kong and Japan.

## Does it collect any data?

No. There is no analytics, no crash reporting sent anywhere and no account. The update check asks the update server whether there’s a newer version, and that’s all.

## What does the name mean?

_Incipit_ is Latin for “it begins”. Old manuscripts had no title pages, so a text was known by its first words, and scribes marked them with that word. It seemed the right name for an app where everything starts with a blank sheet.

## Something is wrong. Where do I tell you?

Write to [incipit@elm.fm](mailto:incipit@elm.fm). Say what you did, what you expected and what happened instead; a screenshot helps a lot. Every message is read.
