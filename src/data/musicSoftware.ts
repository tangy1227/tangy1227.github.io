import type { ProjectRow } from '../components/ui/ProjectList'
import { repo, youtubeVideo } from './links'

// Shown on the front page (Music → Production tools) and on /music-software/.
// Links with an empty href are hidden on the front page until filled in.
export const maxTools: Required<ProjectRow>[] = [
  {
    title: 'Max for Live Autotune Plugin',
    kicker: 'Max for Live · Group project',
    blurb:
      "A group-built Ableton Live device on Max's retune~ object that recreates the Auto-Tune effect. I designed the interface: a key and scale selector plus a virtual keyboard for choosing which notes to snap to.",
    tags: ['Max for Live', 'Ableton Live', 'Pitch Correction'],
    links: [
      { label: 'Download patch', href: 'https://drive.google.com/file/d/1qqJr31b5-teQ23SfbHPjiAhd2qd4-aow/view?usp=sharing' },
    ],
  },
  {
    title: 'Generative Drum Machine',
    kicker: 'Max/MSP',
    blurb:
      'A four-voice Max drum machine. Program patterns by hand, or generate them from per-voice probability tables, with envelope controls on every voice.',
    tags: ['Max/MSP', 'Generative Music', 'Drums'],
    links: [
      { label: 'Download patch', href: 'https://drive.google.com/file/d/1KmEWMCYRJhd1Ge90Bu23pznEGTHNok_C/view?usp=sharing' },
      { label: 'Documentation', href: 'https://drive.google.com/file/d/1eN58-Ae_MxGRswTx39pLevBc_ozu22Sb/view?usp=sharing' },
    ],
  },
]

/** Everything on /music-software/: newest first, then the two undated Max tools, then the game. */
export const musicSoftware: ProjectRow[] = [
  {
    title: 'Fuzz Pedal Model',
    kicker: 'DSP · 2022',
    blurb:
      "A MATLAB recreation of Z Squared DSP's Vector Drive fuzz chain, with seven controls: gain, fuzz frequency and shape, a three-band EQ, and volume.",
    tags: ['MATLAB', 'Distortion', 'EQ'],
    links: [{ label: 'GitHub', href: repo('Fuzz-Pedal-Modelling') }],
  },
  {
    title: 'Chord Candy',
    kicker: 'Web app · 2021–22',
    blurb:
      'A web piano for practicing voice leading through chord progressions: a Tone.js keyboard in the browser, with a Flask back end that works out the voicing with the least finger movement.',
    tags: ['JavaScript', 'Tone.js', 'Flask'],
    links: [
      { label: 'GitHub', href: 'https://github.com/ripkenwalker/ChordCandyRepo' },
      { label: 'Demo', href: youtubeVideo('0frLCgISUSI') },
    ],
  },
  {
    title: 'Automatic Drum Transcription',
    kicker: 'Group project · 2021',
    blurb:
      'Finds drum hits in a loop with spectral-flux onset detection, then labels each one (kick, snare, hi-hat) with a kNN classifier on MFCCs trained on 1,000+ one-shots. I built the classifier and the evaluation on the MDB Drums dataset.',
    tags: ['Python', 'librosa', 'kNN', 'MFCC'],
    links: [
      { label: 'GitHub', href: 'https://github.com/mmcmullen7/ACA-Fall2021-FinalProject' },
      { label: 'Slides', href: 'https://drive.google.com/file/d/1Z8Kgn4kenKj2U5BPjrKzKTCwGVkkC5d9/view?usp=sharing' },
    ],
  },
  {
    title: '12 Tone Generator',
    kicker: 'Max/MSP · 2021',
    blurb:
      'A teaching patch for twelve-tone music. Play a row on the on-screen keyboard or generate one at random, and it builds the 12×12 matrix, then plays it back as prime, inversion, retrograde or retrograde inversion, highlighting each cell as it sounds.',
    tags: ['Max/MSP', 'Music Theory', 'MIDI'],
    links: [
      { label: 'Docs', href: 'https://drive.google.com/file/d/1TuNIP5w8fTTbMu8jYJl3Hk_peou4QhwD/view?usp=sharing' },
      { label: 'Audio', href: 'https://drive.google.com/file/d/1UZbCm-oOIuHu7JIonn74NCFCPZ4kK9yz/view?usp=sharing' },
    ],
  },
  {
    title: 'EQ Remote',
    kicker: 'Max/MSP · 2020',
    blurb:
      'A live-performance tool for moving between songs: tilting a phone sweeps high-pass and low-pass filters over the mix. TouchOSC sends the accelerometer data to a Max patch, which drives the filters through filtergraph~.',
    tags: ['Max/MSP', 'TouchOSC', 'Filters'],
    links: [{ label: 'Demo', href: youtubeVideo('3n-ZVS9f9zI') }],
  },
  ...maxTools,
  {
    title: 'Escape',
    kicker: 'Game · 2023',
    blurb:
      'A survival-horror game in Unity and C#, with monsters that patrol and chase the player and ambience and audio cues built into the gameplay. Shown at a school arcade event, where playtesters gave it positive feedback.',
    tags: ['Unity', 'C#', 'Game Audio'],
    links: [],
  },
]
