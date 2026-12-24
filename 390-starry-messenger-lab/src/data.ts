import { DefenseQuestion, JupiterNightData, VenusPhaseData } from './types';

export const JUPITER_NIGHTS: JupiterNightData[] = [
  {
    id: 0,
    label: 'Night I',
    date: 'Jan 7, 1610',
    moons: [-0.46, 0.28, 0.56, 0.80],
    note: 'One companion west of Jupiter, three aligned to the east.'
  },
  {
    id: 1,
    label: 'Night II',
    date: 'Jan 8, 1610',
    moons: [-0.76, -0.44, -0.24, 0.42],
    note: 'Three companions have swung to the west; one remains east.'
  },
  {
    id: 2,
    label: 'Night III',
    date: 'Jan 10, 1610',
    moons: [-0.62, -0.30, 0.34, 0.72],
    note: 'Balanced pair on either side—clearly carried along with Jupiter.'
  },
  {
    id: 3,
    label: 'Night IV',
    date: 'Jan 11, 1610',
    moons: [-0.82, -0.58, -0.36, -0.18],
    note: 'All four moons gathered west of Jupiter in a straight orbital plane!'
  }
];

export const VENUS_PHASES: VenusPhaseData[] = [
  {
    id: 'crescent',
    label: 'Crescent',
    date: 'Oct 1610',
    illumination: 0.22,
    apparentRadius: 48,
    hint: 'Thin bright sickle—Venus is near Earth and appears very large.'
  },
  {
    id: 'quarter',
    label: 'Quarter',
    date: 'Nov 1610',
    illumination: 0.50,
    apparentRadius: 34,
    hint: 'Half-lit disc—Venus sits at greatest angle from the Sun.'
  },
  {
    id: 'gibbous',
    label: 'Gibbous',
    date: 'Dec 1610',
    illumination: 0.78,
    apparentRadius: 24,
    hint: 'More than half lit and noticeably smaller—moving behind the Sun!'
  },
  {
    id: 'full',
    label: 'Full',
    date: 'Jan 1611',
    illumination: 0.96,
    apparentRadius: 19,
    hint: 'Nearly fully illuminated and tiny—directly across the far side of the Sun!'
  }
];

export const DEFENSE_QUESTIONS: DefenseQuestion[] = [
  {
    id: 'q_jupiter',
    objection:
      '“Young scholar, ancient philosophy is clear: every celestial sphere must revolve around the Earth! How dare your spyglass claim otherwise?”',
    options: [
      {
        id: 'opt_jupiter_moons',
        label: 'Present Night I–IV Log: Jupiter’s 4 moons shift nightly around Jupiter, proving Earth is not the sole center of orbit.',
        correct: true,
        feedback: 'Air-tight evidence! Four moons visibly circle Jupiter itself—contradicting a single Earth-centered cosmos.'
      },
      {
        id: 'opt_fog',
        label: 'Argue that canal fog bent the starlight into four false reflections.',
        correct: false,
        feedback: 'The professor scoffs! Fog blurs stars, but your crisp-air sketches tracked real orbital motion across four nights.'
      },
      {
        id: 'opt_lens',
        label: 'Claim the brass telescope is enchanted and cannot be questioned.',
        correct: false,
        feedback: 'Empirical science relies on repeatable observation, not authority or magic. Present your recorded sketches!'
      }
    ]
  },
  {
    id: 'q_venus',
    objection:
      '“Even if Jupiter has companions, Ptolemy’s epicycles still keep Earth at the center of the heavens! Why can’t the geocentric model explain Venus?”',
    options: [
      {
        id: 'opt_ptolemy_ok',
        label: 'Admit that Ptolemy’s epicycle produces every phase of Venus.',
        correct: false,
        feedback: 'Check your Model Lab! In Ptolemy’s model, Venus stays between Earth and the Sun, so it can only ever show New or Crescent phases.'
      },
      {
        id: 'opt_venus_phases',
        label: 'Present Venus Phase Log & Copernican Model: Venus shows Gibbous and Full phases, which is physically possible only if Venus orbits the Sun.',
        correct: true,
        feedback: 'Decisive proof! Because Venus displays small Gibbous and Full phases, it must pass behind the Sun—confirming the Copernican heliocentric orbit.'
      },
      {
        id: 'opt_venus_fixed',
        label: 'Claim Venus never changes brightness or shape in the sky.',
        correct: false,
        feedback: 'Your own sketches show Venus changing from a large Crescent to a small Full disc!'
      }
    ]
  }
];
