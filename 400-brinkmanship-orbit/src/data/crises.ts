import { CrisisScenario, DefconLevel, FalseAlarmEvent, HotspotDef, HotspotId } from '../types';

export const HOTSPOTS: Record<HotspotId, HotspotDef> = {
  berlin: {
    id: 'berlin',
    name: 'BERLIN SECTOR',
    coordsLabel: '52.5°N 13.4°E',
    u: 0.522,
    v: 0.265,
    summary: 'Divided air & rail corridor; frontline of European containment.',
  },
  cuba: {
    id: 'cuba',
    name: 'CUBA / ATLANTIC',
    coordsLabel: '22.8°N 82.4°W',
    u: 0.268,
    v: 0.435,
    summary: 'Caribbean naval quarantine zone & medium-range launch sites.',
  },
  cape_canaveral: {
    id: 'cape_canaveral',
    name: 'CAPE CANAVERAL',
    coordsLabel: '28.5°N 80.6°W',
    u: 0.272,
    v: 0.395,
    summary: 'Primary orbital launch complex & lunar telemetry tracking hub.',
  },
  baikonur: {
    id: 'baikonur',
    name: 'BAIKONUR COSMODROME',
    coordsLabel: '45.9°N 63.3°E',
    u: 0.655,
    v: 0.305,
    summary: 'Heavy-lift orbital launch site & deep-space tracking station.',
  },
  geneva: {
    id: 'geneva',
    name: 'GENEVA SUMMIT',
    coordsLabel: '46.2°N 06.1°E',
    u: 0.506,
    v: 0.295,
    summary: 'Neutral diplomatic venue for strategic arms-control negotiations.',
  },
  moscow: {
    id: 'moscow',
    name: 'MOSCOW COMMAND',
    coordsLabel: '55.7°N 37.6°E',
    u: 0.578,
    v: 0.235,
    summary: 'Direct hotline terminal & strategic deterrence headquarters.',
  },
};

export const DEFCON_LABELS: Record<DefconLevel, { name: string; color: string }> = {
  5: { name: 'DETENTE', color: '#10b981' },
  4: { name: 'GUARDED', color: '#38bdf8' },
  3: { name: 'ELEVATED', color: '#f59e0b' },
  2: { name: 'HIGH ALERT', color: '#f97316' },
  1: { name: 'BRINK', color: '#ef4444' },
};

export const CRISIS_SCENARIOS: CrisisScenario[] = [
  {
    id: 'berlin_airlift',
    year: 1948,
    eraLabel: '1948 • CONTAINMENT',
    title: 'BERLIN BLOCKADE & AIRLIFT',
    hotspot: 'berlin',
    secondaryHotspot: 'moscow',
    briefing:
      'All rail, road, and canal access into West Berlin has been sealed. Two million civilians face winter shortages within weeks.',
    redLineClue:
      'INTERCEPT: Armed ground convoys forcing the highway checkpoint will be treated as an act of war.',
    options: [
      {
        id: 'airlift',
        category: 'LOGISTICS',
        title: 'Round-the-Clock Airlift',
        description: 'Sustain the city via treaty-protected air corridors without crossing ground checkpoints.',
        defconDelta: 0,
        scienceDelta: 10,
        trustDelta: 15,
        scoreDelta: 350,
        outcomeHeadline: 'OPERATION VITTLES SUCCEEDS',
        outcomeText:
          'Cargo flights land every 90 seconds using precision radar approach control. The blockade fails peacefully without a shot fired.',
        milestoneUnlocked: 'Berlin Airlift Radar Logistics',
        arcTarget: 'geneva',
      },
      {
        id: 'armored_convoy',
        category: 'ESCALATION',
        title: 'Armored Highway Convoy',
        description: 'Send tanks down the Autobahn to smash through the roadblocks by force.',
        defconDelta: -2,
        scienceDelta: 0,
        trustDelta: -15,
        scoreDelta: 50,
        outcomeHeadline: 'CHECKPOINT CLASH — DEFCON SPIKE',
        outcomeText:
          'Crossing the ground red line triggers mobilized artillery on both sides. Emergency mediators narrowly halt an open battle.',
        arcTarget: 'moscow',
      },
      {
        id: 'concede_sector',
        category: 'DIPLOMACY',
        title: 'Evacuate West Berlin',
        description: 'Withdraw garrison forces immediately to avoid any confrontation.',
        defconDelta: 1,
        scienceDelta: 0,
        trustDelta: -20,
        scoreDelta: 100,
        outcomeHeadline: 'CREDIBILITY ERODED',
        outcomeText:
          'Immediate tension drops, but allies lose faith in collective deterrence commitments across Europe.',
      },
    ],
  },
  {
    id: 'sputnik_shock',
    year: 1957,
    eraLabel: '1957 • ORBITAL DAWN',
    title: 'SPUTNIK & THE SPACE RACE',
    hotspot: 'baikonur',
    secondaryHotspot: 'cape_canaveral',
    briefing:
      'An artificial satellite launched from Baikonur is transmitting radio pulses overhead every 96 minutes. Public anxiety over orbital vulnerability is soaring.',
    redLineClue:
      'INTERCEPT: Deploying anti-satellite interceptors or orbital weapons will trigger a militarized space race.',
    options: [
      {
        id: 'civilian_space',
        category: 'SCIENCE',
        title: 'Civilian Aerospace & IGY Data',
        description: 'Fund an open civilian space agency and launch scientific Earth-observation satellites.',
        defconDelta: 1,
        scienceDelta: 25,
        trustDelta: 12,
        scoreDelta: 400,
        outcomeHeadline: 'PEACEFUL ORBITAL COMPETITION',
        outcomeText:
          'Explorer telemetry discovers Earth’s radiation belts while keeping outer space framed around science rather than orbital bombardment.',
        milestoneUnlocked: 'Civilian Space Agency & Explorer I',
        arcTarget: 'cape_canaveral',
      },
      {
        id: 'orbital_weapons',
        category: 'ESCALATION',
        title: 'Orbital Interceptor Program',
        description: 'Fast-track armed anti-satellite missiles to shoot down rival spacecraft.',
        defconDelta: -2,
        scienceDelta: 10,
        trustDelta: -18,
        scoreDelta: 75,
        outcomeHeadline: 'ORBITAL ARMS RACE IGNITED',
        outcomeText:
          'Weaponizing orbit crosses a critical strategic threshold, prompting retaliatory bomber alerts.',
        arcTarget: 'baikonur',
      },
      {
        id: 'dismiss_orbit',
        category: 'DIPLOMACY',
        title: 'Downplay Orbital Capability',
        description: 'Dismiss the satellite as a propaganda stunt and freeze aerospace budgets.',
        defconDelta: 0,
        scienceDelta: -5,
        trustDelta: -10,
        scoreDelta: 120,
        outcomeHeadline: 'TECHNOLOGICAL GAP WIDENS',
        outcomeText:
          'Tension stays flat, but allied scientific leadership falls years behind in telemetry and propulsion.',
      },
    ],
  },
  {
    id: 'cuban_quarantine',
    year: 1962,
    eraLabel: '1962 • OCTOBER CRISIS I',
    title: 'CUBAN MISSILE CRISIS: DETECTION',
    hotspot: 'cuba',
    secondaryHotspot: 'cape_canaveral',
    briefing:
      'High-altitude U-2 reconnaissance photographs confirm medium-range nuclear missile batteries under construction 90 miles offshore.',
    redLineClue:
      'INTERCEPT: Direct airstrikes on missile sites will trigger automatic battlefield nuclear authorization.',
    options: [
      {
        id: 'naval_quarantine',
        category: 'DETERRENCE',
        title: 'Naval Quarantine & UN Proof',
        description: 'Establish a strict maritime quarantine line and present recon photos at the UN.',
        defconDelta: -1,
        scienceDelta: 8,
        trustDelta: 12,
        scoreDelta: 420,
        outcomeHeadline: 'CALIBRATED QUARANTINE HOLDS',
        outcomeText:
          'The naval perimeter halts missile shipments while preserving time and face-saving room for high-level diplomacy.',
        milestoneUnlocked: 'Calibrated Naval Quarantine',
        arcTarget: 'cape_canaveral',
      },
      {
        id: 'surprise_airstrike',
        category: 'ESCALATION',
        title: 'Immediate Surgical Airstrike',
        description: 'Bomb the launch sites at dawn before warheads become operational.',
        defconDelta: -3,
        scienceDelta: 0,
        trustDelta: -25,
        scoreDelta: 0,
        outcomeHeadline: 'RED LINE CROSSED — BRINKMANSHIP',
        outcomeText:
          'Airstrikes hit active coastal batteries, triggering full strategic bomber launch protocols!',
        arcTarget: 'moscow',
      },
      {
        id: 'un_wait',
        category: 'DIPLOMACY',
        title: 'Unconditional Diplomatic Wait',
        description: 'Issue a protest memo and allow incoming freighters to unload unimpeded.',
        defconDelta: -1,
        scienceDelta: 0,
        trustDelta: -18,
        scoreDelta: 100,
        outcomeHeadline: 'BATTERIES NEAR COMPLETION',
        outcomeText:
          'Without deterrence pressure, launch pads become operational, sharply raising strategic vulnerability.',
      },
    ],
  },
  {
    id: 'black_saturday',
    year: 1962,
    eraLabel: '1962 • OCTOBER CRISIS II',
    title: 'BLACK SATURDAY: BACK-CHANNEL',
    hotspot: 'cuba',
    secondaryHotspot: 'moscow',
    briefing:
      'A recon plane is downed over Cuba while two conflicting cables arrive from Moscow: one conciliatory, one demanding missile parity in Turkey.',
    redLineClue:
      'INTERCEPT: Moscow seeks a dignified exit — a secret reciprocal pullback avoids public humiliation.',
    options: [
      {
        id: 'back_channel',
        category: 'DIPLOMACY',
        title: 'Back-Channel Hotline Deal',
        description: 'Pledge non-invasion publicly and commit privately to withdraw obsolete Jupiter missiles.',
        defconDelta: 2,
        scienceDelta: 5,
        trustDelta: 22,
        scoreDelta: 500,
        outcomeHeadline: 'THE BRINK IS AVERTED',
        outcomeText:
          'Freighters reverse course, Cuban sites are dismantled under verification, and a direct Moscow–Washington Hotline is established.',
        milestoneUnlocked: 'Moscow–Washington Hotline',
        arcTarget: 'moscow',
      },
      {
        id: 'hardline_ultimatum',
        category: 'ESCALATION',
        title: '24-Hour Invasion Ultimatum',
        description: 'Reject both cables and order amphibious assault forces to launch.',
        defconDelta: -3,
        scienceDelta: 0,
        trustDelta: -30,
        scoreDelta: 0,
        outcomeHeadline: 'ESCALATION SPIRAL',
        outcomeText:
          'Refusing a diplomatic off-ramp locks both superpowers onto an irreversible collision course.',
        arcTarget: 'cuba',
      },
      {
        id: 'tighten_blockade',
        category: 'DETERRENCE',
        title: 'Fire Warning Shots at Subs',
        description: 'Drop signaling depth charges near patrolling submarines to force surfacing.',
        defconDelta: -1,
        scienceDelta: 0,
        trustDelta: -8,
        scoreDelta: 150,
        outcomeHeadline: 'NEAR-MISS IN THE ATLANTIC',
        outcomeText:
          'A submarine flotilla officer barely vetoes a nuclear torpedo launch. Tension spikes dangerously before talks resume.',
        arcTarget: 'cuba',
      },
    ],
  },
  {
    id: 'salt_talks',
    year: 1972,
    eraLabel: '1972 • ARMS CONTROL',
    title: 'SALT I VERIFICATION TALKS',
    hotspot: 'geneva',
    secondaryHotspot: 'moscow',
    briefing:
      'Strategic arsenals have reached rough parity. Negotiators in Geneva can freeze ICBM launchers, but deadlock over how to verify compliance.',
    redLineClue:
      'INTERCEPT: On-site military inspections inside missile fields will be rejected as espionage.',
    options: [
      {
        id: 'satellite_verification',
        category: 'SCIENCE',
        title: 'Orbital Satellite Verification',
        description: 'Ratify "National Technical Means" — mutual non-interference with reconnaissance satellites.',
        defconDelta: 1,
        scienceDelta: 22,
        trustDelta: 18,
        scoreDelta: 450,
        outcomeHeadline: 'SALT I & ABM TREATY SIGNED',
        outcomeText:
          'Space-based orbital telemetry becomes the trusted eye of arms control, capping strategic launchers and enshrining detente.',
        milestoneUnlocked: 'SALT I Satellite Verification',
        arcTarget: 'moscow',
      },
      {
        id: 'onsite_demand',
        category: 'ESCALATION',
        title: 'Demand On-Site Inspections',
        description: 'Insist on unrestricted military inspectors inside rival silos or walk out.',
        defconDelta: -1,
        scienceDelta: 0,
        trustDelta: -14,
        scoreDelta: 110,
        outcomeHeadline: 'GENEVA TALKS COLLAPSE',
        outcomeText:
          'Talks stall over sovereignty red lines, triggering a costly wave of multi-warhead MIRV deployments.',
      },
      {
        id: 'unverified_pledge',
        category: 'DIPLOMACY',
        title: 'Unverified Goodwill Freeze',
        description: 'Sign an informal handshake freeze with no verification mechanism.',
        defconDelta: 0,
        scienceDelta: 5,
        trustDelta: -6,
        scoreDelta: 200,
        outcomeHeadline: 'MUTUAL SUSPICION LINGERS',
        outcomeText:
          'Without telemetry verification, domestic hawks question compliance on both sides.',
      },
    ],
  },
  {
    id: 'apollo_soyuz',
    year: 1975,
    eraLabel: '1975–1991 • DETENTE SUMMIT',
    title: 'APOLLO–SOYUZ & DETENTE ACCORD',
    hotspot: 'cape_canaveral',
    secondaryHotspot: 'baikonur',
    briefing:
      'Following lunar triumphs and arms-control frameworks, engineers propose an international docking adapter to link rival capsules in Earth orbit.',
    redLineClue:
      'INTERCEPT: Shared technical standards and public cooperation build lasting trust for deep nuclear reductions.',
    options: [
      {
        id: 'joint_docking',
        category: 'SCIENCE',
        title: 'Joint Orbital Docking & START',
        description: 'Approve the Apollo–Soyuz orbital handshake and anchor a long-term arms-reduction summit.',
        defconDelta: 1,
        scienceDelta: 28,
        trustDelta: 22,
        scoreDelta: 550,
        outcomeHeadline: 'HANDSHAKE IN EARTH ORBIT',
        outcomeText:
          'Crews dock 140 miles above Europe, proving rival space programs can collaborate peacefully and paving the road to strategic reductions.',
        milestoneUnlocked: 'Apollo–Soyuz Orbital Handshake',
        arcTarget: 'baikonur',
      },
      {
        id: 'solo_station',
        category: 'DETERRENCE',
        title: 'Closed Military Space Station',
        description: 'Cancel joint docking and fund a classified reconnaissance orbital platform instead.',
        defconDelta: -1,
        scienceDelta: 12,
        trustDelta: -15,
        scoreDelta: 140,
        outcomeHeadline: 'DETENTE CHILLS',
        outcomeText:
          'Suspicion returns to orbital operations, delaying strategic arms reductions by a decade.',
        arcTarget: 'moscow',
      },
      {
        id: 'symbolic_flyby',
        category: 'DIPLOMACY',
        title: 'Radio Greeting Flyby Only',
        description: 'Exchange ceremonial radio greetings from separate orbits without docking hardware.',
        defconDelta: 0,
        scienceDelta: 12,
        trustDelta: 8,
        scoreDelta: 300,
        outcomeHeadline: 'CAUTIOUS COEXISTENCE',
        outcomeText:
          'A cordial signal in orbit keeps channels open, though deeper scientific integration waits.',
        arcTarget: 'geneva',
      },
    ],
  },
];

export const FALSE_ALARM_EVENTS: FalseAlarmEvent[] = [
  {
    id: 'equinox_glint',
    station: 'EARLY-WARNING SATELLITE OKO-4',
    hotspot: 'moscow',
    clue: 'TELEMETRY SIGNATURE: 5 high-altitude IR flashes over Montana. Ground over-the-horizon radar shows ZERO ballistic tracks; matches spring equinox sunlight glinting off high-altitude cirrus clouds.',
    durationSec: 9.5,
    verifiedReport:
      'ALARM CLEARED: Confirmed solar glint false positive. Calm telemetry verification prevented accidental retaliation.',
  },
  {
    id: 'training_tape',
    station: 'NORAD CHEYENNE TELEMETRY',
    hotspot: 'cape_canaveral',
    clue: 'TELEMETRY SIGNATURE: 220 incoming tracks on console display, but PAVE PAWS coastal radars and BMEWS polar arrays report 0 live returns. Checksum matches Test Scenario Tape #46.',
    durationSec: 9.0,
    verifiedReport:
      'ALARM CLEARED: Faulty training tape isolated from live command bus. Deterrence discipline held.',
  },
  {
    id: 'moonrise_radar',
    station: 'THULE POLAR RADAR ARRAY',
    hotspot: 'berlin',
    clue: 'TELEMETRY SIGNATURE: Massive metallic return rising over Norway at 2,500 miles range. Angular velocity matches lunar rise above the horizon, not an ICBM arc.',
    durationSec: 9.0,
    verifiedReport:
      'ALARM CLEARED: Confirmed moonrise radar echo. Command composure prevented false escalation.',
  },
];

export function computeStrategicRank(
  victory: boolean,
  defcon: DefconLevel,
  science: number,
  trust: number
): string {
  if (!victory || defcon <= 1) return 'NUCLEAR BRINK — DEFCON 1';
  if (defcon >= 5 && science >= 70 && trust >= 75) return 'ARCHITECT OF DETENTE';
  if (defcon >= 4 && science >= 55 && trust >= 60) return 'MASTER OF BRINKMANSHIP';
  if (defcon >= 3) return 'STRATEGIC STABILIZER';
  return 'SURVIVOR ON THE EDGE';
}
