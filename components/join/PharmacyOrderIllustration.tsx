"use client";

import { Avatar, Character } from "@/components/story/Character";
import { At } from "@/components/story/fx";
import {
  Bag,
  Bottle,
  Card,
  Check,
  LINE,
  Lines,
  MUTE_2,
  OK,
  Phone,
  RED,
  Sheet,
} from "@/components/story/props";
import { Drift, LoopBar, Lp, PartnerLoopFrame } from "@/components/join/PartnerLoopFrame";

/**
 * Hero illustration for /join/pharmacy, in the Pharmacy green accent. One
 * calm 11 s loop (same approach as the doctor hero):
 *  - an order arrives: the phone rings and vibrates, a badge bounces
 *  - the pharmacist leans in and presses "Accept" (tap and ripple)
 *  - the prescription card and the medicines pop in; the medicines drop into
 *    the bag one by one, and the bag bounces once when it is sealed
 *  - a delivery driver walks in, takes the bag and a check pops (finished frame)
 * Small accents drift all the time and a bar fills across the loop.
 *
 * Built from the story Character and props. The motion is the CSS in
 * app/globals.css ("Partner loop illustrations"); see PartnerLoopFrame.
 */

function Backdrop() {
  return (
    <g className="fill-tone">
      <circle cx="290" cy="140" r="120" opacity=".07" />
      <circle cx="60" cy="60" r="44" opacity=".06" />
      <g opacity=".16">
        <path d="M356 28h8v-8h8v8h8v8h-8v8h-8v-8h-8z" />
        <circle cx="30" cy="250" r="4" />
      </g>
    </g>
  );
}

/** The incoming order on the phone screen (screen coordinates). */
function RequestScreen() {
  return (
    <g>
      <Avatar role="patient" cx={18.5} cy={15} r={9} bg={MUTE_2} />
      <Lines x={7} y={29} widths={[24, 16]} gap={7} />
      <circle cx="10" cy="47" r="6.5" fill={RED} />
      <Lp a="press">
        <circle cx="28" cy="47" r="6.5" fill={OK} />
        <path
          d="M24.8 47.2L27 49.4L31.4 44.8"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Lp>
      <Lp a="ripple">
        <circle cx="28" cy="47" r="8" fill="none" className="stroke-tone" strokeWidth="1.4" />
      </Lp>
      <Lp a="tap">
        <circle cx="28" cy="47" r="10" fill="none" className="stroke-tone" strokeWidth="1.6" />
        <circle cx="28" cy="47" r="3.5" className="fill-tone" opacity=".8" />
      </Lp>
    </g>
  );
}

/** The finished frame on the phone: order accepted. */
function AcceptedScreen() {
  return (
    <g>
      <Check cx={18.5} cy={22} r={12} />
      <Lines x={8} y={40} widths={[22, 14]} gap={7} />
    </g>
  );
}

function Scene() {
  return (
    <g>
      <Backdrop />

      {/* Slowly drifting accents. */}
      <Drift x={172} y={108} kind="plus" d={0} t={8} fx={8} />
      <Drift x={228} y={120} kind="pill" d={2.5} t={9} fx={-6} />
      <Drift x={378} y={66} kind="plus" d={1.5} t={10} fx={-6} />
      <Drift x={16} y={122} kind="pill" d={4} t={9} fx={6} />
      <Drift x={352} y={200} kind="dot" d={5.5} t={8} fx={4} />

      {/* Shelf */}
      <rect x="24" y="60" width="150" height="5" rx="2.5" className="fill-tone" opacity=".35" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Bottle key={i} x={34 + i * 28} y={24 + (i % 2) * 2} />
      ))}

      {/* Rings spread out from the phone while the order waits. */}
      {[0.35, 1.25, 2.15].map((delay) => (
        <Lp key={delay} a="ring" d={delay}>
          <circle cx="143" cy="199" r="30" fill="none" className="stroke-tone" strokeWidth="3" />
        </Lp>
      ))}

      {/* The delivery driver walks in from the right, always inside the frame. */}
      <Lp a="driver">
        <Character role="driver" pose="give" x={256} y={66} s={1} flip />
      </Lp>

      <Lp a="lean">
        <Character role="pharmacist" pose="phone" x={30} y={84} s={1.2}>
          <Lp a="vib">
            <Phone x={94} y={96} w={44} h={76}>
              <Lp a="req">
                <RequestScreen />
              </Lp>
              <Lp a="pop">
                <AcceptedScreen />
              </Lp>
            </Phone>
          </Lp>
        </Character>
      </Lp>

      {/* The notification badge on the phone bounces while the order waits. */}
      <Lp a="badge">
        <At x={170} y={154}>
          <circle r="8" fill={RED} stroke="#fff" strokeWidth="1.6" />
          <rect x="-1" y="-4.2" width="2" height="5" rx="1" fill="#fff" />
          <circle cy="3.2" r="1.1" fill="#fff" />
        </At>
      </Lp>

      {/* The order card: the prescription sheet and its lines slide in, a check follows. */}
      <Lp a="card">
        <Card x={200} y={16} w={150} h={58} r={18}>
          <Lp a="sheet">
            <Sheet x={12} y={7} w={36} h={44} lines={2} />
          </Lp>
          <Lp a="lines">
            <Lines x={60} y={20} widths={[60, 40]} gap={11} />
          </Lp>
          <Lp a="tick">
            <Check cx={132} cy={29} r={10} />
          </Lp>
        </Card>
      </Lp>

      {/* Counter */}
      <rect x="176" y="230" width="224" height="40" className="fill-[color-mix(in_oklch,var(--tone)_20%,white)]" />
      <rect x="176" y="230" width="224" height="6" className="fill-[color-mix(in_oklch,var(--tone)_34%,white)]" />
      <rect x="0" y="262" width="400" height="38" className="fill-[color-mix(in_oklch,var(--tone)_20%,white)]" />
      <rect x="0" y="262" width="400" height="5" className="fill-[color-mix(in_oklch,var(--tone)_34%,white)]" />

      {/* Medicines pop up one by one and drop into the bag (hidden behind it). */}
      {[0, 0.5, 1].map((shift) => (
        <Lp key={shift} a="drop" sh={shift}>
          <Bottle x={202} y={150} />
        </Lp>
      ))}

      {/* The bag: drops onto the counter, bumps as medicines land, bounces when
          sealed, then ends up in the driver's hand. */}
      <Lp a="bag">
        <Bag x={200} y={170} />
      </Lp>
      <Lp a="spark">
        <At x={212} y={156}>
          <path
            d="M-2.5 -8h5v5.5h5.5v5h-5.5v5.5h-5v-5.5h-5.5v-5h5.5z"
            className="fill-tone-solid"
          />
        </At>
      </Lp>

      {/* Picked up. */}
      <Lp a="chk">
        <At x={300} y={42}>
          <circle r="25" fill="#1F2937" opacity=".08" cy="3" />
          <circle r="24" fill="#fff" stroke={LINE} strokeWidth="1.2" />
          <Check cx={0} cy={0} r={16} />
        </At>
      </Lp>

      {/* Progress across the loop. */}
      <LoopBar x={190} y={281} w={140} />
    </g>
  );
}

export function PharmacyOrderIllustration({
  label,
  pauseLabel,
  playLabel,
}: {
  label: string;
  pauseLabel: string;
  playLabel: string;
}) {
  return (
    <PartnerLoopFrame label={label} pauseLabel={pauseLabel} playLabel={playLabel}>
      <Scene />
    </PartnerLoopFrame>
  );
}
