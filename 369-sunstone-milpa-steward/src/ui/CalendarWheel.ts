import {
  DAYS_PER_YEAR,
  DRY_RETURN_DAY,
  MONSOON_START_DAY,
  RAIN_START_DAY,
  ZENITH_WINDOWS,
} from '../calendar';
import { CalendarInfo } from '../types';

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function buildGearTeethPath(cx: number, cy: number, innerR: number, outerR: number, teeth: number): string {
  const pts: string[] = [];
  const step = 360 / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.25;
    const a2 = a0 + step * 0.5;
    const a3 = a0 + step * 0.75;
    const p0 = polarToCartesian(cx, cy, innerR, a0);
    const p1 = polarToCartesian(cx, cy, outerR, a1);
    const p2 = polarToCartesian(cx, cy, outerR, a2);
    const p3 = polarToCartesian(cx, cy, innerR, a3);
    pts.push(`${i === 0 ? 'M' : 'L'} ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`);
    pts.push(`L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`);
    pts.push(`L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`);
    pts.push(`L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`);
  }
  pts.push('Z');
  return pts.join(' ');
}

export class CalendarWheel {
  private outerGearEl: SVGGElement | null = null;
  private innerGearEl: SVGGElement | null = null;
  private sunCoreEl: SVGCircleElement | null = null;

  constructor(container: HTMLElement) {
    const rainStartDeg = (RAIN_START_DAY / DAYS_PER_YEAR) * 360;
    const monsoonStartDeg = (MONSOON_START_DAY / DAYS_PER_YEAR) * 360;
    const dryReturnDeg = (DRY_RETURN_DAY / DAYS_PER_YEAR) * 360;

    const zenithDots = ZENITH_WINDOWS.map(([start]) => {
      const deg = ((start + 4) / DAYS_PER_YEAR) * 360;
      const pt = polarToCartesian(60, 60, 44, deg);
      return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.6" fill="#f2c14e" stroke="#2a1f08" stroke-width="1"/>`;
    }).join('');

    const outerTeeth = buildGearTeethPath(60, 60, 50, 55, 19);
    const innerTeeth = buildGearTeethPath(60, 60, 26, 30, 13);

    container.innerHTML = `
      <svg viewBox="0 0 120 120" width="100%" height="100%" role="img" aria-label="Maya 260-day and 365-day calendar rings">
        <defs>
          <radialGradient id="jadeCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#6ff2c5"/>
            <stop offset="65%" stop-color="#229671"/>
            <stop offset="100%" stop-color="#0f4735"/>
          </radialGradient>
        </defs>

        <!-- Outer 365-Day Haab' Gear -->
        <g id="haab-gear" transform="rotate(0 60 60)">
          <path d="${outerTeeth}" fill="#594d38" stroke="#b8a172" stroke-width="1.2"/>
          <circle cx="60" cy="60" r="49" fill="#233027" stroke="#8c7a56" stroke-width="1.5"/>
          <!-- Dry Season Arc (warm ochre) -->
          <path d="${describeArc(60, 60, 44, 0, rainStartDeg)}" fill="none" stroke="#d99441" stroke-width="6" stroke-linecap="butt"/>
          <path d="${describeArc(60, 60, 44, dryReturnDeg, 359.5)}" fill="none" stroke="#d99441" stroke-width="6" stroke-linecap="butt"/>
          <!-- Early/Late Rainy Arc (turquoise) -->
          <path d="${describeArc(60, 60, 44, rainStartDeg, monsoonStartDeg)}" fill="none" stroke="#48b8d0" stroke-width="6" stroke-linecap="butt"/>
          <!-- Peak Monsoon Arc (deep azure) -->
          <path d="${describeArc(60, 60, 44, monsoonStartDeg, dryReturnDeg)}" fill="none" stroke="#2485c7" stroke-width="6" stroke-linecap="butt"/>
          <!-- Zenith Sun Markers -->
          ${zenithDots}
          <circle cx="60" cy="60" r="38" fill="none" stroke="#8c7a56" stroke-width="1" stroke-dasharray="3 3"/>
        </g>

        <!-- Inner 260-Day Tzolk'in Gear (counter-rotating) -->
        <g id="tzolkin-gear" transform="rotate(0 60 60)">
          <path d="${innerTeeth}" fill="#355245" stroke="#38c99a" stroke-width="1.2"/>
          <circle cx="60" cy="60" r="24" fill="#182720" stroke="#38c99a" stroke-width="1.2"/>
          <circle cx="60" cy="60" r="17" fill="none" stroke="#8c7a56" stroke-width="1" stroke-dasharray="2 3"/>
          <circle id="sunstone-core" cx="60" cy="60" r="10" fill="url(#jadeCore)" stroke="#f2c14e" stroke-width="1.5"/>
        </g>

        <!-- Top Alignment Pointer (Observatory Sightline) -->
        <polygon points="60,2 55,11 65,11" fill="#f2c14e" stroke="#1b1408" stroke-width="1"/>
      </svg>
    `;

    this.outerGearEl = container.querySelector('#haab-gear');
    this.innerGearEl = container.querySelector('#tzolkin-gear');
    this.sunCoreEl = container.querySelector('#sunstone-core');
  }

  public update(cal: CalendarInfo): void {
    // Rotate Haab' ring counter-clockwise so current day aligns with top golden pointer
    const haabAngle = -((cal.dayOfYear / DAYS_PER_YEAR) * 360);
    // Rotate Tzolk'in inner gear clockwise for interlocking gear motion
    const tzolkinAngle = (cal.tzolkinIndex / 260) * 360;

    if (this.outerGearEl) {
      this.outerGearEl.setAttribute('transform', `rotate(${haabAngle.toFixed(1)} 60 60)`);
    }
    if (this.innerGearEl) {
      this.innerGearEl.setAttribute('transform', `rotate(${tzolkinAngle.toFixed(1)} 60 60)`);
    }
    if (this.sunCoreEl) {
      if (cal.droughtSeverity === 'severe') {
        this.sunCoreEl.setAttribute('stroke', '#e05a47');
        this.sunCoreEl.setAttribute('stroke-width', '2.5');
      } else if (cal.isZenith) {
        this.sunCoreEl.setAttribute('stroke', '#fff29c');
        this.sunCoreEl.setAttribute('stroke-width', '3');
      } else {
        this.sunCoreEl.setAttribute('stroke', '#f2c14e');
        this.sunCoreEl.setAttribute('stroke-width', '1.5');
      }
    }
  }
}
