---
description: 'How Incipit updates itself, release and pre-release channels, and installs where updates are handled elsewhere.'
---

# Updates

Incipit keeps itself up to date, quietly and safely. This chapter explains how, and how to change it.

## How updates work

By default, Incipit:

1. **checks** once a day, in the background, for a new version;
2. **downloads** it quietly when there is one, usually as a small patch from the version you already have rather than the whole app;
3. **verifies** it: every update is signed, and the signature is checked before anything is installed, so only genuine updates are ever applied;
4. **asks you to restart** when it’s ready. Restart when it suits you; until then, nothing changes.

Your notebook is never touched by an update.

## The Updates settings

Open **Settings › Updates** to see the version you have and what’s happening:

- **Check for Updates** checks now. It’s also in the app menu and the command list.
- When an update is available, its **Release Notes** are shown, with **Download & Install**, **Skip This Version**, or **Download Manually…** if you’d rather install it yourself.
- When an update is ready, **Restart Now** finishes it.

Under **Preferences**:

- **Check automatically** turns the daily check on or off.
- **Download automatically** lets Incipit fetch and prepare updates in the background, so they’re ready the next time you restart. Turn it off to decide each time.
- **Update channel** chooses what you receive:
  - **Release**: finished versions only. The right choice for most people.
  - **Pre-release**: earlier builds with upcoming changes, for people who like to try things first and don’t mind the odd rough edge.

## When Incipit can’t update itself

Sometimes self-updating isn’t possible, and Settings says why:

- **On a Mac, if Incipit is run from the disk image or Downloads** rather than from Applications, macOS doesn’t let it replace itself. Drag Incipit into your Applications folder and open it from there.
- **On a read-only disk**, there’s nowhere to write the update.
- **If you installed Incipit with a Linux package** (`.deb` or `.rpm`), your package manager is in charge of updates. Update Incipit the way you update everything else on that system. The install script installs a version that can update itself.

Some releases need a newer system version, or have to be installed by hand. In that case Incipit says so and offers **Download Manually…**.

## What changed

Every version’s changes are listed in the [changelog](/changelog), newest first, and the release notes for an update are shown in Settings before you install it.
