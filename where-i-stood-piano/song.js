/* ============================================================================
   SONG DATA — "Where I Stood" by Missy Higgins
   ----------------------------------------------------------------------------
   This file is meant to be EDITED. If a note sounds wrong, just change it here
   and refresh the page. You don't need to touch app.js.

   How it works:
     - The song is split into SECTIONS (Verse, Chorus, etc).
     - Each section has two independent "streams":
         melody : the right-hand tune you sing  (shown as BLUE falling notes)
         chords : the left-hand accompaniment    (shown as ORANGE falling notes)
     - Each stream is a list of [thing, beats] pairs played one after another:
         ['D4', 1]      = play the note D4 for 1 beat
         ['F#4', 0.5]   = play F#4 for half a beat (an eighth note)
         ['r', 2]       = rest (silence) for 2 beats
         ['Bm', 4]      = play the Bm chord for 4 beats (chords stream only)
     - Note names: letter + optional # + octave.  Middle C = C4.
       Sharps available: C#, D#, F#, G#, A#.  (This song uses F#, C#, G#.)

   Tempo: 72 BPM, 4 beats per bar. Key of A major.

   ⚠ Accuracy note: the melody was transcribed by reading a faint scanned PDF,
   so treat it as a close approximation and tweak to taste. The CHORD names are
   taken directly from the printed chord chart and are accurate.
   ============================================================================ */

const SONG = {
  title: "Where I Stood",
  composer: "Missy Higgins",
  bpm: 72,
  beatsPerBar: 4,
  keyName: "A major",

  // Chord shapes used for the falling orange blocks (left hand, low register).
  chordVoicings: {
    'A':    ['A2', 'C#3', 'E3'],
    'Bm':   ['B2', 'D3',  'F#3'],
    'E':    ['E2', 'G#2', 'B2'],
    'D':    ['D3', 'F#3', 'A3'],
    'F#m':  ['F#2','A2',  'C#3'],
    'F#m7': ['F#2','A2',  'C#3', 'E3'],
    'Bm7':  ['B2', 'D3',  'F#3', 'A3'],
    'A2':   ['A2', 'B2',  'E3'],
    'D2':   ['D3', 'E3',  'A3'],
    'Esus': ['E2', 'A2',  'B2'],
  },

  sections: [

    // ---------------------------------------------------------------- VERSE 1
    {
      name: "Verse 1",
      lyric: "I don't know what I've done, or if I like what I've begun, " +
             "but something told me to run, and honey you know me it's all or none.",
      melody: [
        // "I don't know what I've done"
        ['r',.5],['D4',.5],['D4',.5],['E4',.5], ['D4',1],['C#4',.5],['D4',1.5], ['r',3],
        // "or if I like what I've begun"
        ['r',.5],['D4',.5],['E4',.5],['F#4',.5], ['E4',1],['D4',.5],['C#4',.5],['D4',1], ['E4',1.5],['r',1.5],
        // "but something told me to run"
        ['r',.5],['D4',.5],['E4',.5],['D4',.5], ['C#4',.5],['D4',.5],['E4',1], ['D4',1],['r',3],
        // "and honey you know me it's all or none"
        ['r',.5],['C#4',.5],['D4',.5],['E4',.5], ['F#4',.5],['E4',.5],['D4',.5],['C#4',.5], ['D4',2],['r',2],
      ],
      chords: [
        ['Bm',4], ['A',4], ['E',4], ['Bm',4],
        ['A',4],  ['E',4], ['A',4], ['E',4],
      ],
    },

    // ---------------------------------------------------------------- VERSE 2
    {
      name: "Verse 2",
      lyric: "There were sounds in my head, little voices whispering, " +
             "that I should go and this should end, oh and I found myself listening.",
      melody: [
        // "There were sounds in my head"
        ['D4',.5],['D4',.5],['E4',1], ['D4',.5],['E4',.5],['F#4',1], ['r',4],
        // "a little voice is whispering"
        ['r',.5],['E4',.5],['F#4',.5],['E4',.5], ['D4',.5],['E4',.5],['D4',.5],['C#4',.5], ['D4',1.5],['r',2.5],
        // "that I should go and this should end"
        ['D4',.5],['E4',.5],['F#4',.5],['E4',.5], ['D4',.5],['E4',.5],['D4',1], ['r',4],
        // "oh, and I found myself listening"
        ['r',.5],['F#4',.5],['E4',.5],['F#4',.5], ['G#4',.5],['F#4',.5],['E4',.5],['D4',.5],
        ['E4',1],['D4',.5],['C#4',.5],['D4',1], ['r',1],
      ],
      chords: [
        ['Bm',4], ['A',4], ['E',4], ['Bm',2],['A',1],['A2',1],
        ['E',2],['Esus',1],['E',1], ['D',4], ['A',4], ['E',2],['Esus',1],['E',1],
      ],
    },

    // ----------------------------------------------------------------- CHORUS
    {
      name: "Chorus",
      lyric: "'Cause I don't know who I am, who I am without you, all I know is that I should. " +
             "And I don't know if I could stand another hand upon you, all I know is that I should. " +
             "'Cause she will love you more than I could, she who dares to stand where I stood.",
      melody: [
        // "Cos I don't know who I am"
        ['A4',.5],['A4',.5],['F#4',.5],['A4',.5], ['B4',.5],['A4',.5],['F#4',1], ['r',4],
        // "who I am without you"
        ['r',.5],['F#4',.5],['A4',.5],['B4',.5], ['A4',.5],['F#4',.5],['E4',1], ['r',4],
        // "all I know is that I should"
        ['r',.5],['E4',.5],['F#4',.5],['A4',.5], ['F#4',.5],['E4',.5],['D4',1], ['r',4],
        // "And I don't know if I could stand"
        ['A4',.5],['A4',.5],['F#4',.5],['A4',.5], ['B4',.5],['A4',.5],['F#4',1], ['r',4],
        // "another hand upon you ... all I know is that I should"
        ['r',.5],['F#4',.5],['A4',.5],['B4',.5], ['A4',.5],['F#4',.5],['E4',1], ['r',4],
        // "Cos she will love you more than I could"
        ['F#4',.5],['F#4',.5],['A4',.5],['B4',.5], ['A4',.5],['F#4',.5],['E4',.5],['F#4',.5], ['E4',1],['r',3],
        // "she who dares to stand where I stood"
        ['D4',.5],['E4',.5],['F#4',.5],['A4',.5], ['F#4',.5],['E4',.5],['D4',.5],['C#4',.5], ['D4',2],['r',2],
      ],
      chords: [
        ['D',4], ['A',4], ['E',2],['Esus',1],['E',1],
        ['D',4], ['F#m7',4], ['E',4],
        ['D',4], ['A',4], ['E',2],['Esus',2],
        ['Bm7',4], ['A',2],['A2',2], ['F#m',2],['Esus',2],
        ['D',4], ['A',4],
      ],
    },

    // ------------------------------------------------------------ CODA / OUTRO
    {
      name: "Coda",
      lyric: "...where I stood, oh, she who dares to stand where I stood.",
      melody: [
        // "where I stood, oh"
        ['F#4',.5],['E4',.5],['D4',1], ['r',.5],['E4',.5],['D4',1], ['r',4],
        // "she who dares to stand where I stood"
        ['r',.5],['D4',.5],['E4',.5],['F#4',.5], ['A4',.5],['F#4',.5],['E4',.5],['D4',.5],
        ['C#4',.5],['D4',2.5],['r',1],
      ],
      chords: [
        ['E',2],['F#m7',2], ['E',2],['D',2],
        ['A',2],['A2',2], ['Esus',2],['A',2],
      ],
    },

  ],
};

// expose for app.js
if (typeof window !== 'undefined') window.SONG = SONG;
