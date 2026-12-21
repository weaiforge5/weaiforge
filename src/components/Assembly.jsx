import { useState } from 'react'

// All three parts share the same axonometric projection. The offsets let
// the illustration close up without moving the figure or its controls.
const plane = 'matrix(1 .5 -1 .5 0 0)'
const left = 'matrix(1 .5 0 1 -190 0)'
const right = 'matrix(1 -.5 0 1 0 95)'
const corners = [[0,-81],[-162,0],[162,0],[0,81]]

function Plate({ depth, paint, children }) {
  return <>
    <path d={`M-185 -4.5 H185 V${depth} Q185 ${depth+3} 180 ${depth+5} L10 ${depth+90} Q0 ${depth+95} -10 ${depth+90} L-180 ${depth+5} Q-185 ${depth+3} -185 ${depth}Z`}
      fill={`url(#${paint}-edge)`} />
    <g transform={plane}>
      <rect x="-95" y="-95" width="190" height="190" rx="10" fill={`url(#${paint})`} stroke="#fff" strokeOpacity=".6" strokeWidth="1.4"/>
      {children}
    </g>
  </>
}

function Corners({ part }) {
  return corners.map(([x,y]) => <use key={x+','+y} x={x} y={y} href={'#'+part}/>)
}

function Drawing() {
  return <svg className="assembly" viewBox="-280 -20 560 510" aria-hidden="true">
    <defs>
      <linearGradient id="alloy" x2=".65" y2="1">
        <stop stopColor="#dedfdc"/><stop offset=".5" stopColor="#f9f9f7"/><stop offset="1" stopColor="#cbcdca"/>
      </linearGradient>
      <linearGradient id="alloy-edge">
        <stop stopColor="#aaa"/><stop offset=".018" stopColor="#f1f1ed"/><stop offset=".475" stopColor="#c2c4c1"/>
        <stop offset=".49" stopColor="#e8e9e7"/><stop offset=".516" stopColor="#8a8d8b"/><stop offset=".985" stopColor="#adb0ad"/><stop offset="1" stopColor="#dbdcd9"/>
      </linearGradient>
      <linearGradient id="graphite" x2="1" y2=".6">
        <stop stopColor="#686c6d"/><stop offset=".48" stopColor="#393c3c"/><stop offset="1" stopColor="#191b1b"/>
      </linearGradient>
      <linearGradient id="graphite-edge">
        <stop stopColor="#242627"/><stop offset=".025" stopColor="#515352"/><stop offset=".47" stopColor="#313333"/>
        <stop offset=".5" stopColor="#565959"/><stop offset=".53" stopColor="#161818"/><stop offset=".98" stopColor="#242726"/><stop offset="1" stopColor="#464846"/>
      </linearGradient>
      <linearGradient id="copper" x2=".2" y2="1">
        <stop stopColor="#ff8b43"/><stop offset=".55" stopColor="#ff550c"/><stop offset="1" stopColor="#ff6a27"/>
      </linearGradient>
      <linearGradient id="copper-edge">
        <stop stopColor="#dc3900"/><stop offset=".03" stopColor="#ff7b34"/><stop offset=".46" stopColor="#fa4906"/>
        <stop offset=".5" stopColor="#ff9b46"/><stop offset=".54" stopColor="#be3300"/><stop offset="1" stopColor="#ea4000"/>
      </linearGradient>
      <pattern id="vents" width="6" height="26" patternUnits="userSpaceOnUse">
        <rect width="3.5" height="24" rx="1.7" fill="#151717"/><rect width=".8" height="23" x="3.6" fill="#fff" opacity=".55"/>
      </pattern>
      <pattern id="pins" width="5" height="5" patternUnits="userSpaceOnUse">
        <rect width="2.6" height="5" fill="#ffdc98"/>
      </pattern>
      <pattern id="holes" width="5" height="5" patternUnits="userSpaceOnUse">
        <circle cx="2.5" cy="2.5" r="1.25" fill="#434545"/>
      </pattern>
      <g id="bolt">
        <ellipse cy=".6" rx="6.2" ry="3.3" fill="#fff"/>
        <ellipse rx="6.2" ry="3.2" fill="#474948"/>
        <ellipse rx="5" ry="2.45" fill="url(#alloy-edge)"/>
        <path d="M-2 0l1 -1h2l1 1 -1 1h-2Z" fill="#353635"/>
      </g>
      <g id="post">
        <path fill="url(#alloy-edge)" d="M-6 0v-17h12V0q-6 6 -12 0"/>
        <ellipse cy="-17" rx="6" ry="3" fill="#ccc"/><ellipse cy="-17" rx="3.4" ry="1.7" fill="#292b2b"/>
      </g>
      <g id="trace" fill="none" stroke="#ffbc75" strokeWidth="1">
        {Array.from({length:7},(_,i)=><path key={i} d={`M${i*5-15} -40v-10l-14 -14v-17`}/>)}
        <rect x="-36" y="-84" width="45" height="6" fill="url(#pins)" stroke="none"/>
        <rect x="34" y="-73" width="22" height="13" rx="1" fill="#282928"/>
        <rect x="34" y="-59" width="22" height="4" fill="url(#pins)" stroke="none"/>
      </g>
      <filter id="soft" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <g fill="none" stroke="currentColor" strokeWidth=".8">
      <path opacity=".23" strokeDasharray="4 5" d="M-270 204L98 388M270 204L-98 388M-265 110L238 361M265 110L-238 361M-230 420L196 207M230 420L-196 207"/>
      <path opacity=".5" d="M-254 43h12m-6 -6v12M242 43h12m-6 -6v12M-254 430h12m-6 -6v12M242 430h12m-6 -6v12"/>
    </g>
    <g className="part base">
      <g transform="translate(0 354)">
        <path d="M-182 49L0 -34L190 49L0 144Z" fill="#1e211f" opacity=".22" filter="url(#soft)"/>
        <g transform="translate(0 31) scale(.94)"><Plate depth={12} paint="graphite"/></g>
        <Plate depth={32} paint="alloy">
          <rect x="-78" y="-78" width="156" height="156" rx="5" fill="url(#graphite)"/>
          <rect x="-66" y="-66" width="132" height="132" fill="url(#vents)"/>
        </Plate>
        <g transform={left}>
          <rect x="19" y="4" width="78" height="24" fill="url(#vents)"/>
          <rect x="116" y="9" width="28" height="13" rx="3" fill="#262828" stroke="#eee"/>
          <path stroke="#adafaa" strokeWidth="2" d="M121 15h18"/>
          <circle cx="162" cy="15" r="4" fill="#202221"/><circle cx="162" cy="15" r="2.5" fill="#ff560b"/>
        </g>
        <g transform={right}><rect x="21" y="4" width="144" height="24" fill="url(#vents)"/></g>
        <Corners part="post"/>
      </g>
    </g>
    <g className="guides" stroke="currentColor" opacity=".45" strokeDasharray="3 4">
      {corners.map(([x,y])=><path key={x+','+y} d={`M${x} ${120+y}v218`}/>)}
    </g>
    <g transform="translate(0 244)">
      <g transform="translate(0 12) scale(.96)"><Plate depth={6} paint="graphite"/></g>
      <Plate depth={12} paint="copper">
        {[0,90,180,270].map(angle=><use key={angle} href="#trace" transform={`rotate(${angle})`}/>)}
        <rect x="-43" y="-43" width="86" height="86" fill="#171818"/>
        <rect x="-38" y="-38" width="76" height="76" fill="url(#graphite)" stroke="#92928b"/>
        <rect x="-25" y="-25" width="50" height="50" fill="url(#alloy)"/>
      </Plate>
      <Corners part="bolt"/>
      <g transform={left}><rect x="23" y="2" width="54" height="7" fill="url(#pins)"/></g>
    </g>
    <g className="part lid">
      <g transform="translate(0 113)">
        <g transform="translate(0 23) scale(.96)"><Plate depth={10} paint="graphite"/></g>
        <Plate depth={23} paint="alloy">
          <rect x="-72" y="-87" width="144" height="16" fill="url(#holes)"/>
          <rect x="-72" y="71" width="144" height="16" fill="url(#holes)"/>
          <path d="M-90 -59H90M-90 59H90" stroke="#aaa" strokeWidth=".6"/>
          <path transform="translate(-47 -30) scale(1.78)" fill="#fc500b" d="M0 0h13l11 23-6.3 13ZM19 0h13l11 23-6.3 13ZM38 0h16l-8 16Z"/>
        </Plate>
        <Corners part="bolt"/>
        <g transform={left}>
          <path d="M20 11H99" stroke="#818382" strokeWidth="4" strokeLinecap="round"/>
          <path d="M20 11H45" stroke="#ff5b11" strokeWidth="4" strokeLinecap="round"/>
          <path d="M132 6v10m5 -10v10m4 -10v10m7 -10v10m3 -10v10m6 -10v10m6 -10v10" stroke="#383b3b" strokeWidth="2"/>
        </g>
        <g transform={right}><rect x="24" y="5" width="138" height="14" fill="url(#holes)"/></g>
      </g>
    </g>
  </svg>
}

export default function Assembly() {
  const [closed, setClosed] = useState(false)
  return <figure className={closed ? 'machine assembled' : 'machine'}>
    <Drawing/>
    <figcaption>
      <span>Fig. 01 / {closed ? 'Assembled' : 'Exploded view'}</span>
      <button type="button" onClick={() => setClosed(!closed)}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
          <path d={closed ? 'M4 5L8 1l4 4M4 11l4 4 4-4' : 'M4 1l4 4 4-4M4 15l4-4 4 4'}/>
          <path d="M1 8h14"/>
        </svg>{closed ? 'Separate layers' : 'Assemble'}
      </button>
    </figcaption>
  </figure>
}
