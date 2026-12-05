"use client";

import { Avatar, Character } from "@/components/story/Character";
import { At } from "@/components/story/fx";
import {
  Bag,
  Card,
  Check,
  LINE,
  Lines,
  MapBg,
  MUTE_2,
  OK,
  Phone,
  Pin,
  RED,
  Route,
} from "@/components/story/props";
import { Drift, LoopBar, Lp, PartnerLoopFrame } from "@/components/join/PartnerLoopFrame";

/**
 * Hero illustration for /join/driver, in the Pharmacy green accent. One calm
 * 11 s loop (same approach as the doctor hero):
 *  - a delivery request arrives: the phone rings and vibrates, a badge bounces
 *  - the driver leans in and presses "Accept" (tap and ripple)
 *  - the map appears; the route draws to the shop and then to the home while
 *    a pin travels along it, destination pins pulse and dots drive past
 *  - a check pops at the shop (pickup) and at the home (delivery, finished frame)
 * Small accents drift all the time and a bar fills across the loop.
 *
 * Built from the story Character, map and bag props. The motion is the CSS in
 * app/globals.css ("Partner loop illustrations"); see PartnerLoopFrame.
 */

/**
 * Map coordinates (inside the map card): the driver starts at A, the shop is
 * B, the home is C. The pin / bag keyframes (lp-pin, lp-bagmove) assume
 * A-C = (122,-128) and B-C = (0,-128): keep them in step if these change.
 */
const A = { x: 190, y: 102 };
const B = { x: 68, y: 102 };
const C = { x: 68, y: 230 };

/** Colour of the small dots that drive past (a neutral, so they read as traffic). */
const TRAFFIC = "#94A3B8";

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

function AcceptedScreen() {
  return (
    <g>
      <Check cx={18.5} cy={22} r={12} />
      <Lines x={8} y={40} widths={[22, 14]} gap={7} />
    </g>
  );
}

/** A small dot that drives along a road of the map (`axis` is the direction of travel). */
function Traffic({
  axis,
  cx,
  cy,
  dist,
  t,
  d,
  color,
}: {
  axis: "x" | "y";
  cx: number;
  cy: number;
  dist: number;
  t: number;
  d: number;
  color: "tone" | "grey";
}) {
  return (
    <Lp a={axis === "x" ? "tr-x" : "tr-y"} d={d} t={t} vars={{ "--dist": `${dist}px` }}>
      <circle
        cx={cx}
        cy={cy}
        r="3.2"
        className={color === "tone" ? "fill-tone-solid" : undefined}
        fill={color === "grey" ? TRAFFIC : undefined}
      />
    </Lp>
  );
}

function Scene() {
  return (
    <g>
      <g className="fill-tone">
        <circle cx="60" cy="250" r="80" opacity=".07" />
        <circle cx="150" cy="40" r="30" opacity=".05" />
      </g>

      {/* Slowly drifting accents. */}
      <Drift x={22} y={104} kind="plus" d={0} t={8} fx={6} />
      <Drift x={146} y={206} kind="pill" d={2.5} t={9} fx={-4} />
      <Drift x={134} y={96} kind="dot" d={4.5} t={8} fx={4} />

      {/* Rings spread out from the phone while the request waits. */}
      {[0.35, 1.25, 2.15].map((delay) => (
        <Lp key={delay} a="ring" d={delay}>
          <circle cx="98" cy="180" r="28" fill="none" className="stroke-tone" strokeWidth="3" />
        </Lp>
      ))}

      <Lp a="lean">
        <Character role="driver" pose="phone" x={4} y={84} s={1}>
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
      <rect x="0" y="262" width="156" height="38" className="fill-[color-mix(in_oklch,var(--tone)_20%,white)]" />
      <rect x="0" y="262" width="156" height="5" className="fill-[color-mix(in_oklch,var(--tone)_34%,white)]" />

      {/* The notification badge on the phone bounces while the request waits. */}
      <Lp a="badge">
        <At x={121} y={143}>
          <circle r="8" fill={RED} stroke="#fff" strokeWidth="1.6" />
          <rect x="-1" y="-4.2" width="2" height="5" rx="1" fill="#fff" />
          <circle cy="3.2" r="1.1" fill="#fff" />
        </At>
      </Lp>

      {/* The request card, with a tick once accepted. */}
      <Lp a="reqcard">
        <Card x={12} y={14} w={136} h={56} r={18}>
          <Lp a="wiggle">
            <Bag x={12} y={9} s={0.75} />
          </Lp>
          <Lines x={56} y={19} widths={[58, 40]} gap={11} />
          <Lp a="tick">
            <Check cx={122} cy={28} r={10} />
          </Lp>
        </Card>
      </Lp>

      {/* The map. */}
      <Lp a="map">
        <Card x={158} y={14} w={234} h={272} r={18}>
          <At x={8} y={8}>
            <MapBg w={218} h={256} r={12} />

            {/* Small dots drive along the roads. */}
            <Traffic axis="y" cx={127} cy={14} dist={228} t={4.6} d={0} color="grey" />
            <Traffic axis="y" cx={135} cy={242} dist={-228} t={5.4} d={1.2} color="tone" />
            <Traffic axis="x" cx={200} cy={227} dist={-180} t={5} d={0.6} color="tone" />
            <Traffic axis="x" cx={18} cy={234} dist={180} t={6} d={2} color="grey" />
            <Traffic axis="y" cx={68} cy={10} dist={84} t={3.2} d={0.4} color="grey" />

            {/* The planned route (faint dots), then the line that draws over it. */}
            <g opacity=".45">
              <Route
                points={[
                  [A.x, A.y],
                  [B.x, B.y],
                  [C.x, C.y],
                ]}
              />
            </g>
            <path
              d={`M${A.x} ${A.y}L${B.x} ${B.y}`}
              pathLength={100}
              strokeDasharray="100 200"
              className="lp lp-draw1 stroke-tone"
              fill="none"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d={`M${B.x} ${B.y}L${C.x} ${C.y}`}
              pathLength={100}
              strokeDasharray="100 200"
              className="lp lp-draw2 stroke-tone"
              fill="none"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Destination pins pulse, with a ring spreading from their base. */}
            <Lp a="base" d={0}>
              <ellipse cx={B.x} cy={B.y} rx="12" ry="5" fill="none" className="stroke-tone" strokeWidth="2" />
            </Lp>
            <Lp a="base" d={0.9}>
              <ellipse cx={C.x} cy={C.y} rx="12" ry="5" fill="none" className="stroke-tone" strokeWidth="2" />
            </Lp>
            <Lp a="pulse" d={0}>
              <Pin x={B.x} y={B.y} kind="dot" s={0.9} />
            </Lp>
            <Lp a="pulse" d={0.8}>
              <Pin x={C.x} y={C.y} kind="home" s={0.9} />
            </Lp>

            {/* The bag rides with the driver once it is collected at the shop. */}
            <Lp a="bagmove">
              <Bag x={B.x + 10} y={C.y - 38} s={0.6} />
            </Lp>

            {/* The driver's pin: start, then the shop, then the home. */}
            <Lp a="pin">
              <At x={C.x} y={C.y}>
                <Lp a="halo">
                  <circle r="14" className="fill-tone" opacity=".22" />
                </Lp>
                <circle r="7.5" className="fill-tone-solid" stroke="#fff" strokeWidth="3" />
              </At>
            </Lp>

            {/* Pickup check at the shop. */}
            <Lp a="shopchk">
              <At x={B.x + 36} y={B.y - 32}>
                <circle r="20" fill="#1F2937" opacity=".08" cy="3" />
                <circle r="19" fill="#fff" stroke={LINE} strokeWidth="1.2" />
                <Check cx={0} cy={0} r={13} />
              </At>
            </Lp>

            {/* Handover check at the customer's home (finished frame). */}
            <Lp a="homechk">
              <At x={C.x + 40} y={C.y - 28}>
                <circle r="20" fill="#1F2937" opacity=".08" cy="3" />
                <circle r="19" fill="#fff" stroke={LINE} strokeWidth="1.2" />
                <Check cx={0} cy={0} r={13} />
              </At>
            </Lp>
          </At>
        </Card>
      </Lp>

      {/* Progress across the loop. */}
      <LoopBar x={16} y={288} w={104} />
    </g>
  );
}

export function DriverDeliveryIllustration({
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
