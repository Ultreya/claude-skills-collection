# 🎹 Where I Stood — Piano Falling-Notes Guide

A self-contained, Synthesia-style web app that teaches you to play
**"Where I Stood" by Missy Higgins** on piano. Notes fall from the top of the
screen onto an on-screen keyboard, showing you exactly which keys to press and
when — and it plays the song out loud as it goes.

![what it looks like](docs/preview.png)

- 🔵 **Blue notes** = the melody (right hand)
- 🟠 **Orange notes** = the chords (left hand)

## How to use it

Just open **`index.html`** in any modern web browser — on a computer, tablet,
or phone. No installation, no internet connection, no build step.

1. Press **▶ Start / Play**.
2. Watch the notes fall and press each key as it reaches the keyboard.
3. Tap (or click) any key on the screen to hear that note.

### Controls

| Control | What it does |
|---|---|
| **Play / Pause** | Start or stop playback (or press the **spacebar**) |
| **Restart** | Jump back to the beginning |
| **Seek bar** | Scrub to any point in the song |
| **Speed** | Slow it down to practise (drag down to ~50 bpm), or back up to the original 72 bpm |
| **Note names** | Show the letter name on every falling note and on the C keys |
| **Wait for me** | Practice mode — the song pauses on each melody note until you play the correct key |

You can also play along on your computer keyboard: the home row
`A S D F G H J K L ;` plays the white keys around middle C, and the row above
plays the sharps.

## Song details

- **Key:** A major (F♯, C♯, G♯)
- **Time:** 4/4, "moderate ballad", ♩ = 72
- **Sections included:** Verse 1, Verse 2, Chorus, Coda

## Editing / fixing notes

The whole song lives in **`song.js`**, written in a simple, readable format:

```js
['D4', 1]      // play D4 for 1 beat
['F#4', 0.5]   // play F#4 for half a beat
['r', 2]       // rest for 2 beats
['Bm', 4]      // (chords stream) play a Bm chord for 4 beats
```

If a note sounds off, just edit it in `song.js` and refresh the page —
you never need to touch `app.js`.

> ⚠️ **Accuracy note:** the melody was transcribed by reading a faint scanned
> PDF of the sheet music, so treat the exact pitches as a *close approximation*
> and adjust to taste. The **chord names come straight from the printed chord
> chart and are accurate.**

## Files

```
where-i-stood-piano/
├── index.html   # the app (UI + falling-notes engine + piano synth)
├── song.js      # the song data — edit this to change notes
└── README.md
```

Built with plain HTML5 Canvas + the Web Audio API. No dependencies.
