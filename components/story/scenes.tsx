import type { ReactNode } from "react";
import { Avatar, Character, type CharacterRole } from "@/components/story/Character";
import { At, Fx } from "@/components/story/fx";
import {
  Ambulance,
  Bag,
  Bottle,
  Calendar,
  Card,
  CardIcon,
  Check,
  HospitalGlyph,
  House,
  Laptop,
  LINE,
  Lines,
  MapBg,
  MUTE,
  MUTE_2,
  OK,
  PaperPlane,
  Phone,
  Pin,
  RingWaves,
  Route,
  Sheet,
  SirenButton,
  SoundWaves,
  Tap,
  WalletIcon,
} from "@/components/story/props";
import type { ProviderRole, StoryScene } from "@/lib/service-stories";

/**
 * The drawings for each `SceneKind` (see lib/service-stories.ts). All scenes
 * share one 400 x 300 canvas and carry no text: the words live next to the
 * scene, in the steps list. Every scene is also its own "final frame": with
 * no animation classes active, everything is simply visible in its end state.
 */

export const STORY_VIEWBOX = "0 0 400 300";

const PROVIDER_ROLE: Record<Exclude<ProviderRole, "ambulance">, CharacterRole> = {
  doctor: "doctor",
  nurse: "nurse",
  physio: "physio",
  pharmacist: "pharmacist",
  driver: "driver",
};

function providerRole(scene: StoryScene): CharacterRole {
  return scene.provider && scene.provider !== "ambulance"
    ? PROVIDER_ROLE[scene.provider]
    : "doctor";
}

/* --- shared pieces -------------------------------------------------------- */

/** Soft tinted shapes behind a scene (colour comes from the accent tone). */
function Backdrop({ v = 0 }: { v?: number }) {
  const [x, y, r] = [
    [310, 120, 130],
    [100, 130, 120],
    [250, 100, 125],
  ][v % 3];
  return (
    <g className="fill-tone">
      <circle cx={x} cy={y} r={r} opacity=".07" />
      <circle cx={400 - x * 0.35} cy={300 - y * 0.45} r={r * 0.4} opacity=".06" />
      <g opacity=".16">
        <path d="M34 40h8v-8h8v8h8v8h-8v8h-8v-8h-8z" />
        <circle cx="372" cy="210" r="4" />
        <circle cx="352" cy="232" r="2.5" />
      </g>
    </g>
  );
}

/** Patient standing at the left of a "UI card" scene, pointing at it. */
function PointingPatient({ scene, children }: { scene: StoryScene; children?: ReactNode }) {
  return (
    <Fx a="in-l" d={0.05} t={0.8}>
      <Character role={scene.patient} pose="point" x={10} y={82} s={1.1}>
        {children}
      </Character>
    </Fx>
  );
}

function Glyph({ kind, x, y }: { kind: "phone" | "video"; x: number; y: number }) {
  return (
    <At x={x} y={y}>
      {kind === "phone" ? (
        <g fill="#fff">
          <rect x="-4" y="-7" width="8" height="14" rx="2" />
          <circle cy="4.5" r="1" className="fill-tone-solid" />
        </g>
      ) : (
        <g fill="#fff">
          <rect x="-8" y="-5" width="10" height="10" rx="2.5" />
          <path d="M3 -2.5L8 -5.5V5.5L3 2.5Z" />
        </g>
      )}
    </At>
  );
}

/** Round "call" button with a small handset glyph. */
function CallButton({ x, y, r = 12 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} className="fill-tone-solid" />
      <Glyph kind="phone" x={x} y={y} />
    </g>
  );
}

function Ground({ y = 236 }: { y?: number }) {
  return <rect x="0" y={y} width="400" height={300 - y} className="fill-tone" opacity=".13" />;
}

/** Front hedge: hides the lower body so characters "stand behind" it. */
function Hedge({ y = 224 }: { y?: number }) {
  return (
    <g>
      <rect x="-4" y={y + 14} width="408" height={300 - y} fill="#9ECDA8" />
      {[10, 70, 140, 210, 280, 350].map((cx, i) => (
        <circle key={cx} cx={cx} cy={y + 16} r={i % 2 ? 22 : 26} fill="#9ECDA8" />
      ))}
      {[40, 110, 175, 245, 315, 380].map((cx) => (
        <circle key={cx} cx={cx} cy={y + 26} r="6" fill="#86BB93" />
      ))}
    </g>
  );
}

/** A pressed button bar (tone) with an optional tap ripple. */
function Button({ x, y, w, h = 30, d = 0, tap = true }: { x: number; y: number; w: number; h?: number; d?: number; tap?: boolean }) {
  return (
    <g>
      <Fx a="press" d={d} t={0.5}>
        <rect x={x} y={y} width={w} height={h} rx={h / 2} className="fill-tone-solid" />
        <rect x={x + w / 2 - 22} y={y + h / 2 - 2.5} width="44" height="5" rx="2.5" fill="#fff" opacity=".9" />
      </Fx>
      {tap && <Tap cx={x + w * 0.72} cy={y + h / 2} d={d} />}
    </g>
  );
}

/* --- audio / video --------------------------------------------------------- */

function PickDoctor({ scene }: { scene: StoryScene }) {
  const video = scene.mode === "video";
  const rows: Array<{ role: CharacterRole; online: boolean }> = [
    { role: "doctorB", online: false },
    { role: "pharmacist", online: false },
    { role: "doctor", online: true },
  ];
  return (
    <g>
      <Backdrop v={0} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={200} y={26} w={186} h={218}>
          <rect x="10" y="12" width="166" height="18" rx="9" fill={MUTE_2} />
          <circle cx="21" cy="21" r="4" fill="none" stroke={MUTE} strokeWidth="2" />
          <rect x="32" y="19" width="48" height="4" rx="2" fill={MUTE} />
          {rows.map((row, i) => {
            const y = 40 + i * 58;
            const selected = row.online;
            return (
              <g key={i}>
                {selected ? (
                  <Fx a="pop" d={1.1} t={0.5}>
                    <rect x="6" y={y - 3} width="174" height="56" rx="12" className="fill-tone-soft" />
                    <rect x="6" y={y - 3} width="174" height="56" rx="12" fill="none" className="stroke-tone" strokeWidth="1.8" />
                  </Fx>
                ) : null}
                <Avatar role={row.role} cx={30} cy={y + 25} r={18} bg={MUTE_2} />
                <circle cx="42" cy={y + 39} r="5" fill={row.online ? OK : MUTE} stroke="#fff" strokeWidth="2" />
                <Lines x={58} y={y + 15} widths={[64, 40]} gap={11} />
                {selected ? (
                  <Fx a="press" d={1.9} t={0.5}>
                    <circle cx="152" cy={y + 25} r="14" className="fill-tone-solid" />
                    <Glyph kind={video ? "video" : "phone"} x={152} y={y + 25} />
                  </Fx>
                ) : (
                  <circle cx="152" cy={y + 25} r="14" fill={MUTE_2} />
                )}
              </g>
            );
          })}
        </Card>
        <Tap cx={200 + 152} cy={26 + 40 + 2 * 58 + 25} d={1.9} />
      </Fx>
    </g>
  );
}

function Pay({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={1} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={200} y={46} w={186} h={190}>
          <rect x="10" y="12" width="166" height="56" rx="12" fill="#fff" stroke={LINE} strokeWidth="1.4" />
          <CardIcon x={22} y={26} />
          <Lines x={72} y={28} widths={[70, 44]} gap={11} />
          <Fx a="fade" d={0.9} t={0.4}>
            <rect x="10" y="76" width="166" height="56" rx="12" className="fill-tone-soft" />
            <rect x="10" y="76" width="166" height="56" rx="12" fill="none" className="stroke-tone" strokeWidth="1.8" />
          </Fx>
          <WalletIcon x={22} y={88} />
          <Lines x={72} y={92} widths={[60, 40]} gap={11} />
          <Button x={10} y={146} w={166} h={32} d={2} />
        </Card>
        <Fx a="pop" d={2.6} t={0.55}>
          <Check cx={376} cy={52} r={18} />
        </Fx>
      </Fx>
    </g>
  );
}

function CallAudio({ scene }: { scene: StoryScene }) {
  const doctorPhone = (
    <g>
      <Fx a="vib">
        <Phone x={92} y={96} w={42} h={72} r={-6}>
          <Avatar role="patient" cx={17.5} cy={22} r={13} bg={MUTE_2} />
          <circle cx="9" cy="52" r="7" fill={RED} />
          <Fx a="pulse" t={0.9}>
            <circle cx="26" cy="52" r="7" fill={OK} />
          </Fx>
        </Phone>
      </Fx>
    </g>
  );
  return (
    <g>
      <Backdrop v={2} />
      {/* before the call is answered */}
      <Fx a="early" t={2.7}>
        <Character role={scene.patient} pose="phone" x={6} y={86} s={1.12}>
          <At x={92} y={106} r={-8}>
            <rect x="-17" y="-30" width="34" height="58" rx="7" fill="#2B2F3A" />
            <rect x="-14" y="-27" width="28" height="52" rx="5" fill="#fff" />
            <Avatar role="doctor" cx={0} cy={-10} r={9} bg={MUTE_2} />
            <circle cy="12" r="6" className="fill-tone-solid" />
          </At>
        </Character>
        <Tap cx={96} cy={236} d={0.4} />
        <Character role="doctor" pose="phone" x={274} y={86} s={1.12} flip>
          {doctorPhone}
        </Character>
        <RingWaves x={296} y={202} d={0.5} />
      </Fx>
      {/* after the doctor answers */}
      <Fx a="fade" d={2.7} t={0.5}>
        <Character role={scene.patient} pose="ear" x={6} y={86} s={1.12} talking>
          <At x={93} y={52} r={12}>
            <rect x="-6" y="-12" width="12" height="24" rx="3" fill="#2B2F3A" />
          </At>
        </Character>
        <Character role="doctor" pose="ear" x={274} y={86} s={1.12} flip talking>
          <At x={93} y={52} r={12}>
            <rect x="-6" y="-12" width="12" height="24" rx="3" fill="#2B2F3A" />
          </At>
        </Character>
        <SoundWaves x={142} y={160} d={3} />
        <SoundWaves x={258} y={160} flip d={3.4} />
        <Card x={132} y={30} w={136} h={44} r={22}>
          <circle cx="22" cy="22" r="13" fill={OK} />
          <rect x="16.5" y="14" width="11" height="16" rx="3" fill="#fff" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Fx key={i} a="talk" d={3 + i * 0.12} t={0.7}>
              <rect x={46 + i * 14} y="13" width="6" height="18" rx="3" className="fill-tone-solid" />
            </Fx>
          ))}
        </Card>
      </Fx>
    </g>
  );
}

const RED = "#E5484D";

function CallVideo({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={0} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Laptop x={196} y={42} w={188} h={132}>
          <rect width="178" height="122" rx="4" className="fill-tone-soft" />
          {/* connecting */}
          <Fx a="early" t={2.6}>
            <circle cx="89" cy="61" r="22" fill="#fff" opacity=".7" />
            <RingWaves x={89} y={61} d={0} />
            <circle cx="89" cy="61" r="12" className="fill-tone-solid" />
            <Glyph kind="video" x={89} y={61} />
          </Fx>
          {/* connected */}
          <Fx a="fade" d={2.6} t={0.5}>
            <Avatar role="doctor" cx={89} cy={66} r={46} bg="#fff" />
            <rect x="124" y="8" width="46" height="34" rx="7" fill="#fff" stroke={LINE} strokeWidth="1.4" />
            <Avatar role={scene.patient} cx={147} cy={26} r={13} bg={MUTE_2} />
            <Fx a="live" t={1.2}>
              <circle cx="16" cy="16" r="4.5" fill={RED} />
            </Fx>
            <rect x="25" y="13" width="26" height="6" rx="3" fill={RED} opacity=".85" />
          </Fx>
        </Laptop>
        <Fx a="pop" d={2.9} t={0.5}>
          <Check cx={376} cy={44} r={14} />
        </Fx>
      </Fx>
    </g>
  );
}

/* --- prescription (Audio, Video, Home-Visit only) ---------------------------- */

/** Step 1: the doctor writes a prescription on a sheet inside the app. */
function RxWrite() {
  const rows = [78, 62, 74, 50];
  return (
    <g>
      <Backdrop v={1} />
      <Fx a="in-l" d={0.05} t={0.8}>
        <Character role="doctor" pose="point" x={10} y={82} s={1.1} />
      </Fx>
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={200} y={26} w={186} h={218}>
          <Sheet x={28} y={16} w={130} h={186} lines={0} />
          {rows.map((w, i) => (
            <Fx key={i} a="grow" d={0.9 + i * 0.7} t={0.6} className="origin-left!">
              <rect x="40" y={62 + i * 26} width={w} height="5" rx="2.5" fill={MUTE} />
            </Fx>
          ))}
          <Fx a="swing">
            <rect x="124" y="142" width="4" height="34" rx="2" fill="#2B2F3A" transform="rotate(32 126 159)" />
          </Fx>
        </Card>
        <Fx a="pop" d={4} t={0.5}>
          <Check cx={376} cy={32} r={14} />
        </Fx>
      </Fx>
    </g>
  );
}

/** Step 2 (first scene): the sheet slides from the doctor's phone to the patient's phone. */
function RxSend({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={2} />
      <Avatar role="doctor" cx={90} cy={46} r={26} bg={MUTE_2} />
      <Avatar role={scene.patient} cx={310} cy={46} r={26} bg={MUTE_2} />
      <path d="M144 160H256" stroke={MUTE} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 9" />
      <Phone x={90} y={166} w={86} h={140}>
        <Fx a="early" t={1.6}>
          <Sheet x={10} y={22} w={58} h={86} lines={3} />
        </Fx>
      </Phone>
      <Phone x={310} y={166} w={86} h={140}>
        <Lines x={10} y={14} widths={[40, 26]} gap={10} />
        <Fx a="fly" d={1.2} t={1.6} vars={{ "--fx": "-220px", "--fy": "-12px" }}>
          <Sheet x={10} y={34} w={58} h={86} lines={3} />
        </Fx>
      </Phone>
      <Fx a="pop" d={3} t={0.5}>
        <Check cx={200} cy={110} r={16} />
      </Fx>
    </g>
  );
}

/** Step 2 (second scene): the patient opens and views the prescription in the app. */
function RxView({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={0} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={200} y={26} w={186} h={218}>
          <rect x="10" y="10" width="166" height="26" rx="13" fill={MUTE_2} />
          <Lines x={26} y={20} widths={[70]} h={5} />
          <Fx a="rise" d={0.9} t={0.6}>
            <Sheet x={28} y={50} w={130} h={156} lines={4} />
          </Fx>
        </Card>
        <Tap cx={200 + 93} cy={26 + 130} d={1.6} />
        <Fx a="pop" d={2.8} t={0.5}>
          <Check cx={376} cy={32} r={14} />
        </Fx>
      </Fx>
    </g>
  );
}

/* --- home visit -------------------------------------------------------------- */

function Address({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={2} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={200} y={26} w={186} h={218}>
          <At x={8} y={44}>
            <MapBg w={170} h={164} r={12} />
            <Fx a="drop" d={1.1} t={0.7}>
              <Pin x={104} y={96} />
            </Fx>
            <Fx a="ring" d={1.7} t={1.6}>
              <circle cx="104" cy="96" r="16" className="fill-tone" />
            </Fx>
          </At>
          <rect x="10" y="10" width="166" height="26" rx="13" fill={MUTE_2} />
          <Pin x={26} y={31} s={0.55} />
          <Lines x={40} y={20} widths={[88]} h={5} />
          <Fx a="pop" d={2.4} t={0.5}>
            <Check cx={158} cy={23} r={9} />
          </Fx>
        </Card>
      </Fx>
    </g>
  );
}

function SendRequest({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={0} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={196} y={74} w={190} h={150}>
          <rect x="10" y="12" width="170" height="38" rx="10" fill={MUTE_2} />
          <Pin x={28} y={38} s={0.6} />
          <Lines x={46} y={22} widths={[92, 56]} gap={10} />
          <rect x="10" y="58" width="170" height="38" rx="10" fill={MUTE_2} />
          <CardIcon x={20} y={64} />
          <Lines x={70} y={69} widths={[70]} />
          <Fx a="pop" d={1.4} t={0.5}>
            <Check cx={158} cy={77} r={10} />
          </Fx>
          <Button x={10} y={106} w={170} h={32} d={2.1} />
        </Card>
      </Fx>
      <Fx a="pop" d={2.6} t={0.5}>
        <At x={346} y={48}>
          <circle r="26" fill="#fff" stroke={LINE} strokeWidth="1.4" />
          <Avatar role="doctor" cx={0} cy={0} r={22} bg={MUTE_2} />
          <circle cx="18" cy="-18" r="9" className="fill-tone-solid" />
          <circle cx="18" cy="-18" r="3" fill="#fff" />
        </At>
      </Fx>
      <Fx a="fly" d={2.2} t={1} vars={{ "--fx": "-30px", "--fy": "86px" }}>
        <PaperPlane x={316} y={92} s={0.9} />
      </Fx>
    </g>
  );
}

/* --- accept / track / arrive ------------------------------------------------ */

function Accept({ scene }: { scene: StoryScene }) {
  const role = providerRole(scene);
  return (
    <g>
      <Backdrop v={1} />
      <Fx a="in-l" d={0.05} t={0.8}>
        <Character role={scene.patient} pose="wave" waving x={4} y={86} s={1.1} />
      </Fx>
      <Fx a="in-r" d={0.05} t={0.8}>
        <Character role={role} pose="phone" x={278} y={86} s={1.1} flip>
          <At x={92} y={104} r={-6}>
            <rect x="-21" y="-38" width="42" height="72" rx="8" fill="#2B2F3A" />
            <rect x="-18" y="-35" width="36" height="66" rx="6" fill="#fff" />
            <Avatar role={scene.patient} cx={0} cy={-18} r={10} bg={MUTE_2} />
            <Lines x={-12} y={-2} widths={[24, 16]} gap={8} h={3.5} />
            <rect x="-14" y="16" width="28" height="11" rx="5.5" fill={OK} />
          </At>
        </Character>
      </Fx>
      <Tap cx={278 + 120 - 92 - 0} cy={86 + 104 + 20} d={1.1} />
      <Fx a="pop" d={1.9} t={0.55}>
        <Card x={132} y={36} w={136} h={52} r={16}>
          <Avatar role={role} cx={26} cy={26} r={16} bg={MUTE_2} />
          <Lines x={50} y={17} widths={[56, 36]} gap={11} />
          <Check cx={116} cy={26} r={10} />
        </Card>
      </Fx>
    </g>
  );
}

const ROUTE = [
  [74, 150],
  [74, 72],
  [144, 72],
  [144, 150],
] as const;

function routeVars(points: typeof ROUTE) {
  const end = points[points.length - 1];
  const vars: Record<string, string> = {};
  points.slice(0, 3).forEach((p, i) => {
    vars[`--x${i}`] = `${p[0] - end[0]}px`;
    vars[`--y${i}`] = `${p[1] - end[1]}px`;
  });
  return vars;
}

function Mover({ scene }: { scene: StoryScene }) {
  const ambulance = scene.provider === "ambulance";
  return (
    <g>
      <circle r="19" fill="#fff" />
      <circle r="19" fill="none" className="stroke-tone" strokeWidth="2.4" />
      {ambulance ? (
        <At x={-14} y={-8.5} s={0.215}>
          <Ambulance />
        </At>
      ) : (
        <Avatar role={providerRole(scene)} cx={0} cy={0} r={15} bg={MUTE_2} />
      )}
    </g>
  );
}

function MapTrack({ scene }: { scene: StoryScene }) {
  const end = ROUTE[ROUTE.length - 1];
  const ambulance = scene.provider === "ambulance";
  return (
    <g>
      <Backdrop v={2} />
      <Fx a="in-l" d={0.05} t={0.8}>
        <Character role={scene.patient} pose="phone" x={-10} y={98} s={1.08}>
          <At x={92} y={104} r={-8}>
            <rect x="-17" y="-32" width="34" height="60" rx="7" fill="#2B2F3A" />
            <rect x="-14" y="-29" width="28" height="54" rx="5" fill="#fff" />
            <path d="M-8 18L-8 0L6 0L6 -14" fill="none" className="stroke-tone" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="6" cy="-17" r="3.4" className="fill-tone-solid" />
          </At>
        </Character>
      </Fx>
      <Fx a="in-r" d={0.1} t={0.8}>
        <At x={152} y={16}>
          <rect y="4" width="240" height="180" rx="16" fill="#1F2937" opacity=".08" />
          <MapBg w={240} h={180} />
          <Route points={ROUTE} />
          <Pin x={end[0] + 30} y={end[1] + 4} kind={ambulance ? "dot" : "home"} />
          {/* arrival ring */}
          <Fx a="ring" d={3.4} t={1.6}>
            <circle cx={end[0]} cy={end[1]} r="24" className="fill-tone" />
          </Fx>
          <At x={end[0]} y={end[1]}>
            <Fx a="route" d={0.7} t={2.7} vars={routeVars(ROUTE)}>
              <Mover scene={scene} />
            </Fx>
          </At>
          <Fx a="pop" d={3.4} t={0.5}>
            <Check cx={end[0] + 31} cy={end[1] - 34} r={10} />
          </Fx>
        </At>
        <Card x={152} y={208} w={240} h={56} r={16}>
          {ambulance ? (
            <At x={10} y={18}>
              <rect x="-2" y="-3" width="42" height="30" rx="15" className="fill-tone-soft" />
              <At x={3} y={5} s={0.26}>
                <Ambulance />
              </At>
            </At>
          ) : (
            <Avatar role={providerRole(scene)} cx={28} cy={28} r={18} bg={MUTE_2} />
          )}
          <Lines x={58} y={16} widths={[84, 52]} gap={12} h={5} />
          <CallButton x={212} y={28} r={15} />
        </Card>
      </Fx>
      {scene.withBill && (
        <Fx a="pop" d={1.8} t={0.55}>
          <Card x={14} y={22} w={110} h={66} r={14}>
            <Lines x={12} y={14} widths={[60, 40, 52]} gap={11} />
            <Check cx={88} cy={46} r={13} />
          </Card>
        </Fx>
      )}
    </g>
  );
}

function Arrive({ scene }: { scene: StoryScene }) {
  if (scene.provider === "ambulance") {
    return (
      <g>
        <Backdrop v={1} />
        <rect x="0" y="228" width="400" height="72" className="fill-[color-mix(in_oklch,var(--tone)_20%,white)]" />
        <rect x="0" y="248" width="400" height="52" fill="#CBD4E0" />
        <path d="M0 276H400" stroke="#fff" strokeWidth="3" strokeDasharray="14 12" />
        <Fx a="fade" d={0.1} t={0.6}>
          <Character role={scene.patient} pose="wave" waving x={246} y={46} s={1.0} />
        </Fx>
        <rect x="0" y="232" width="400" height="16" className="fill-[color-mix(in_oklch,var(--tone)_20%,white)]" />
        <Fx a="drive" d={0.2} t={2.4} vars={{ "--from": "-300px" }}>
          <Ambulance x={60} y={206} s={1.25} />
        </Fx>
        <Fx a="pop" d={2.7} t={0.5}>
          <Check cx={350} cy={60} r={17} />
        </Fx>
      </g>
    );
  }
  const role = providerRole(scene);
  return (
    <g>
      <Backdrop v={0} />
      <Ground y={226} />
      <House x={236} y={56} s={0.86} />
      <Fx a="fade" d={0.1} t={0.6}>
        <Character role={scene.patient} pose="wave" waving x={238} y={44} s={0.98} flip />
      </Fx>
      <Fx a="drive" d={0.2} t={2.4} vars={{ "--from": `-${scene.walkInPx ?? 230}px` }}>
        <Character role={role} pose="wave" waving x={92} y={44} s={0.98} />
      </Fx>
      <Hedge y={218} />
      <Fx a="pop" d={2.8} t={0.5}>
        <Check cx={206} cy={68} r={17} />
      </Fx>
    </g>
  );
}

/* --- nurse ------------------------------------------------------------------- */

function NurseType({ scene }: { scene: StoryScene }) {
  const tiles: Array<{ bg: string }> = [{ bg: "#E4F1EE" }, { bg: "#E8EEF5" }, { bg: "#F2E9F4" }];
  return (
    <g>
      <Backdrop v={0} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={196} y={30} w={192} h={212}>
          {tiles.map((tile, i) => (
            <g key={i}>
              <rect x={10 + i * 59} y="12" width="54" height="70" rx="12" fill="#fff" stroke={LINE} strokeWidth="1.4" />
              {i === 0 && (
                <Fx a="fade" d={1} t={0.4}>
                  <rect x={10 + i * 59} y="12" width="54" height="70" rx="12" className="fill-tone-soft" />
                  <rect x={10 + i * 59} y="12" width="54" height="70" rx="12" fill="none" className="stroke-tone" strokeWidth="1.8" />
                </Fx>
              )}
              <Avatar role="nurse" cx={37 + i * 59} cy={36} r={17} bg={tile.bg} />
              <Lines x={22 + i * 59} y={63} widths={[30]} h={4.5} />
            </g>
          ))}
          <Tap cx={37} cy={50} d={1} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="10" y={96 + i * 36} width="172" height="28" rx="10" fill={MUTE_2} />
              <rect x="20" y={103 + i * 36} width="14" height="14" rx="4" fill="#fff" stroke={MUTE} strokeWidth="1.4" />
              <Lines x={44} y={108 + i * 36} widths={[84 - i * 14]} />
              {i < 2 && (
                <Fx a="pop" d={1.8 + i * 0.5} t={0.4}>
                  <rect x="20" y={103 + i * 36} width="14" height="14" rx="4" className="fill-tone-solid" />
                  <path d={`M23.5 ${110 + i * 36}l3.2 3.2 5.6-6.4`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </Fx>
              )}
            </g>
          ))}
        </Card>
      </Fx>
    </g>
  );
}

function CalendarScene({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={1} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Calendar x={196} y={14} w={192} h={150} selected={[3, 2]} marked={[[1, 1], [2, 1], [5, 3]]} />
        <Tap cx={196 + 10 + ((192 - 20) / 7) * 3.5} cy={14 + 34 + ((150 - 46) / 4) * 2.5} d={1.2} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={196 + i * 64} y="174" width="60" height="26" rx="13" fill={i === 1 ? "none" : "#fff"} stroke={LINE} strokeWidth="1.4" />
            <Lines x={196 + 14 + i * 64} y={185} widths={[32]} h={4.5} />
          </g>
        ))}
        <Fx a="pop" d={2.1} t={0.45}>
          <rect x={196 + 64} y="174" width="60" height="26" rx="13" className="fill-tone-solid" />
          <rect x={196 + 64 + 14} y="185" width="32" height="4.5" rx="2.25" fill="#fff" opacity=".9" />
        </Fx>
        <Card x={196} y={212} w={192} h={44} r={14}>
          <CardIcon x={12} y={9} />
          <Lines x={62} y={15} widths={[60, 38]} gap={10} />
          <Fx a="pop" d={3.2} t={0.5}>
            <Check cx={166} cy={22} r={13} />
          </Fx>
        </Card>
        <Tap cx={196 + 30} cy={212 + 22} d={2.9} />
      </Fx>
    </g>
  );
}

/* --- physiotherapy ----------------------------------------------------------- */

function PhysioCategory({ scene }: { scene: StoryScene }) {
  const glyphs: ReactNode[] = [
    <g key="a" className="fill-tone-solid">
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx="0" cy={-12 + i * 8} r="3.2" />
      ))}
    </g>,
    <path key="b" d="M-12 6L-5 -8L2 6L9 -8" fill="none" className="stroke-tone-solid" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />,
    <path key="c" d="M0 10C-14 0 -12 -12 -4 -12C-1 -12 0 -9 0 -9C0 -9 1 -12 4 -12C12 -12 14 0 0 10Z" className="fill-tone-solid" />,
    <path key="d" d="M-9 0h18M0 -9v18" className="stroke-tone-solid" strokeWidth="4.4" strokeLinecap="round" />,
  ];
  return (
    <g>
      <Backdrop v={0} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={196} y={26} w={192} h={218}>
          {glyphs.map((glyph, i) => {
            const x = 10 + (i % 2) * 88;
            const y = 12 + Math.floor(i / 2) * 74;
            return (
              <g key={i}>
                <rect x={x} y={y} width="84" height="66" rx="12" fill="#fff" stroke={LINE} strokeWidth="1.4" />
                {i === 2 && (
                  <Fx a="pop" d={1.1} t={0.45}>
                    <rect x={x} y={y} width="84" height="66" rx="12" className="fill-tone-soft" />
                    <rect x={x} y={y} width="84" height="66" rx="12" fill="none" className="stroke-tone" strokeWidth="1.8" />
                  </Fx>
                )}
                <At x={x + 42} y={y + 27}>{glyph}</At>
                <Lines x={x + 22} y={y + 52} widths={[40]} h={4.5} />
              </g>
            );
          })}
          <Tap cx={10 + 42} cy={12 + 74 + 33} d={1.1} />
          {/* dates */}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={30 + i * 32} cy={184} r="13" fill={MUTE_2} />
          ))}
          {[1, 2].map((i) => (
            <Fx key={i} a="pop" d={2 + i * 0.5} t={0.45}>
              <circle cx={30 + i * 32} cy={184} r="13" className="fill-tone-solid" />
              <circle cx={30 + i * 32} cy={184} r="2.6" fill="#fff" />
            </Fx>
          ))}
        </Card>
      </Fx>
    </g>
  );
}

function Availability({ scene }: { scene: StoryScene }) {
  const picks = [
    [0, 1],
    [1, 2],
  ];
  return (
    <g>
      <Backdrop v={2} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={196} y={14} w={192} h={256}>
          <Avatar role="physio" cx={30} cy={32} r={18} bg={MUTE_2} />
          <circle cx="42" cy="45" r="5" fill={OK} stroke="#fff" strokeWidth="2" />
          <Lines x={58} y={24} widths={[70, 44]} gap={11} />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x="10" y={64 + r * 38} width="30" height="30" rx="9" className="fill-tone-soft" />
              <circle cx="25" cy={79 + r * 38} r="3" className="fill-tone-solid" />
              {[0, 1, 2].map((c) => (
                <rect key={c} x={48 + c * 45} y={64 + r * 38} width="40" height="30" rx="9" fill="#fff" stroke={LINE} strokeWidth="1.4" />
              ))}
            </g>
          ))}
          {picks.map(([r, c], i) => (
            <Fx key={i} a="pop" d={1.1 + i * 0.7} t={0.45}>
              <rect x={48 + c * 45} y={64 + r * 38} width="40" height="30" rx="9" className="fill-tone-solid" />
              <rect x={58 + c * 45} y={76 + r * 38} width="20" height="5" rx="2.5" fill="#fff" opacity=".9" />
            </Fx>
          ))}
          <Tap cx={48 + 45 + 20} cy={64 + 38 * 1 + 15 + 38} d={1.8} />
          <Button x={10} y={188} w={172} h={34} d={3} tap={false} />
          <Tap cx={140} cy={205} d={3} />
        </Card>
        <Fx a="pop" d={3.7} t={0.5}>
          <Check cx={372} cy={246} r={16} />
        </Fx>
      </Fx>
    </g>
  );
}

function Session({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={1} />
      <rect x="40" y="38" width="76" height="62" rx="8" fill="#fff" stroke={LINE} strokeWidth="1.4" />
      <path d="M78 38V100M40 69H116" stroke={LINE} strokeWidth="1.4" />
      <rect x="40" y="38" width="76" height="62" rx="8" className="fill-tone" opacity=".08" />
      <Fx a="drive" d={0.05} t={0.8} vars={{ "--from": "-8px" }}>
        <Character role="physio" pose="cheer" x={14} y={52} s={1.0} />
      </Fx>
      <Fx a="in-r" d={0.25} t={0.8}>
        <Character role={scene.patient} pose="wave" x={262} y={64} s={1.0} flip />
      </Fx>
      <g>
        <rect x="0" y="236" width="400" height="64" className="fill-[color-mix(in_oklch,var(--tone)_20%,white)]" />
        <rect x="0" y="236" width="400" height="6" className="fill-[color-mix(in_oklch,var(--tone)_34%,white)]" />
      </g>
      <Fx a="pop" d={2.6} t={0.5}>
        <Check cx={200} cy={74} r={17} />
      </Fx>
      <Fx a="float" d={2.6}>
        <g className="fill-tone" opacity=".35">
          <path d="M150 120h6v-6h6v6h6v6h-6v6h-6v-6h-6z" />
          <path d="M238 108h5v-5h5v5h5v5h-5v5h-5v-5h-5z" />
        </g>
      </Fx>
    </g>
  );
}

/* --- emergency --------------------------------------------------------------- */

function EmergencyTap({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={2} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <At x={286} y={96}>
          {[0, 0.7].map((delay) => (
            <Fx key={delay} a="ring" d={0.8 + delay} t={1.6}>
              <circle r="46" className="fill-tone" />
            </Fx>
          ))}
          <Fx a="pulse" t={1.8}>
            <SirenButton x={0} y={0} r={42} />
          </Fx>
        </At>
        <Tap cx={286} cy={96} d={0.8} />
        <Fx a="rise" d={1.8} t={0.6}>
          <Card x={196} y={164} w={186} h={72} r={16}>
            <rect x="12" y="12" width="162" height="48" rx="12" fill={MUTE_2} />
            <Pin x={34} y={44} s={0.7} kind="dot" />
            <Lines x={54} y={22} widths={[82, 54]} gap={11} />
            <Fx a="pop" d={2.6} t={0.5}>
              <Check cx={154} cy={36} r={10} />
            </Fx>
          </Card>
        </Fx>
      </Fx>
    </g>
  );
}

function ChooseAmbulance({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={0} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={196} y={22} w={192} h={224}>
          <rect x="10" y="12" width="172" height="56" rx="12" fill="#fff" stroke={LINE} strokeWidth="1.4" />
          <Fx a="pop" d={1.1} t={0.45}>
            <rect x="10" y="12" width="172" height="56" rx="12" className="fill-tone-soft" />
            <rect x="10" y="12" width="172" height="56" rx="12" fill="none" className="stroke-tone" strokeWidth="1.8" />
          </Fx>
          <HospitalGlyph x={40} y={40} />
          <Lines x={68} y={29} widths={[76, 48]} gap={11} />
          <rect x="10" y="76" width="172" height="56" rx="12" fill="#fff" stroke={LINE} strokeWidth="1.4" />
          <At x={20} y={86}>
            <Ambulance s={0.34} />
          </At>
          <Lines x={68} y={93} widths={[64, 40]} gap={11} />
          <Tap cx={150} cy={40} d={1.1} />
          {/* assigned */}
          <rect x="10" y="142" width="172" height="70" rx="12" className="fill-tone-soft" />
          <path d="M10 196H182" stroke="#fff" strokeWidth="6" />
          <Fx a="drive" d={2.4} t={1.4} vars={{ "--from": "-40px" }}>
            <Ambulance x={46} y={150} s={0.62} />
          </Fx>
          <Fx a="pop" d={3.4} t={0.5}>
            <Check cx={160} cy={160} r={12} />
          </Fx>
        </Card>
      </Fx>
    </g>
  );
}

/* --- pharmacy ---------------------------------------------------------------- */

function RxUpload({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={1} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={196} y={16} w={192} h={250}>
          <rect x="12" y="12" width="168" height="84" rx="14" fill="none" className="stroke-tone" strokeWidth="2" strokeDasharray="5 6" />
          <rect x="12" y="12" width="168" height="84" rx="14" className="fill-tone-soft" opacity=".6" />
          <Fx a="fly" d={0.9} t={1.2} vars={{ "--fx": "40px", "--fy": "-60px" }}>
            <Sheet x={73} y={20} w={46} h={60} lines={3} />
          </Fx>
          <Fx a="pop" d={2.2} t={0.5}>
            <Check cx={158} cy={30} r={11} />
          </Fx>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="12" y={106 + i * 32} width="168" height="28" rx="10" fill={MUTE_2} />
              <Fx a="rise" d={2.6 + i * 0.35} t={0.5}>
                <At x={22} y={109 + i * 32} s={0.6}>
                  <Bottle x={0} y={0} />
                </At>
              </Fx>
              <Fx a="grow" d={2.7 + i * 0.35} t={0.6}>
                <rect x="50" y={118 + i * 32} width={96 - i * 16} height="5" rx="2.5" fill={MUTE} />
              </Fx>
            </g>
          ))}
          {/* then the patient places the order */}
          <Button x={12} y={208} w={168} h={32} d={4} />
        </Card>
      </Fx>
    </g>
  );
}

function PharmacyChoose({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={2} />
      <PointingPatient scene={scene} />
      <Fx a="in-r" d={0.15} t={0.8}>
        <Card x={196} y={18} w={192} h={176}>
          <At x={8} y={8}>
            <MapBg w={176} h={160} r={12} />
            <circle cx="30" cy="118" r="6" className="fill-tone" opacity=".25" />
            <circle cx="30" cy="118" r="3.2" className="fill-tone-solid" />
            <Fx a="rise" d={0.7} t={0.5}>
              <Pin x={54} y={56} kind="dot" s={0.8} />
            </Fx>
            <Fx a="rise" d={0.9} t={0.5}>
              <Pin x={146} y={70} kind="dot" s={0.8} />
            </Fx>
            <Fx a="pop" d={1.5} t={0.5}>
              <Pin x={100} y={122} kind="dot" s={1.15} />
            </Fx>
            <Fx a="ring" d={1.9} t={1.5}>
              <circle cx="100" cy="122" r="18" className="fill-tone" />
            </Fx>
          </At>
          <Tap cx={8 + 100} cy={8 + 108} d={1.5} />
        </Card>
        <Card x={196} y={206} w={192} h={50} r={25}>
          <Button x={8} y={8} w={176} h={34} d={3} tap={false} />
          <Tap cx={150} cy={25} d={3} />
        </Card>
        <Fx a="pop" d={3.6} t={0.5}>
          <Check cx={376} cy={214} r={15} />
        </Fx>
      </Fx>
    </g>
  );
}

function PharmacyAccept() {
  return (
    <g>
      <Backdrop v={0} />
      {/* shelves */}
      <g>
        <rect x="24" y="60" width="150" height="5" rx="2.5" className="fill-tone" opacity=".35" />
        <rect x="24" y="112" width="150" height="5" rx="2.5" className="fill-tone" opacity=".35" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Bottle key={i} x={34 + i * 28} y={24 + (i % 2) * 2} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <Bottle key={i} x={44 + i * 32} y={76 + (i % 2) * 2} />
        ))}
      </g>
      <Fx a="in-r" d={0.05} t={0.8}>
        <Character role="pharmacist" pose="hold" x={236} y={72} s={1.12} flip>
          <At x={36} y={96}>
            <Fx a="rise" d={1.2} t={0.6}>
              <Fx a="float" d={1.8}>
                <Bag x={0} y={0} s={1.15} />
              </Fx>
            </Fx>
          </At>
        </Character>
      </Fx>
      <Fx a="pop" d={0.8} t={0.55}>
        <Card x={30} y={150} w={130} h={52} r={16}>
          <Avatar role="pharmacist" cx={26} cy={26} r={16} bg={MUTE_2} />
          <Lines x={50} y={17} widths={[50, 34]} gap={11} />
          <Check cx={108} cy={26} r={10} />
        </Card>
      </Fx>
      <rect x="0" y="238" width="400" height="62" className="fill-[color-mix(in_oklch,var(--tone)_20%,white)]" />
      <rect x="0" y="238" width="400" height="6" className="fill-[color-mix(in_oklch,var(--tone)_34%,white)]" />
    </g>
  );
}

function Handover({ scene }: { scene: StoryScene }) {
  return (
    <g>
      <Backdrop v={2} />
      <Ground y={226} />
      <House x={260} y={50} s={0.78} />
      <Fx a="in-l" d={0.05} t={0.8}>
        <Character role="driver" pose="give" x={34} y={46} s={0.98} />
      </Fx>
      <Character role={scene.patient} pose="hold" x={196} y={46} s={0.98} flip />
      <Hedge y={220} />
      <Fx a="fly" d={1.2} t={1.3} vars={{ "--fx": "-34px", "--fy": "6px" }}>
        <Bag x={226} y={182} s={0.85} />
      </Fx>
      <Fx a="pop" d={2.8} t={0.5}>
        <Check cx={206} cy={42} r={17} />
      </Fx>
    </g>
  );
}

/* --- registry -------------------------------------------------------------- */

const SCENES: Record<StoryScene["kind"], (props: { scene: StoryScene }) => ReactNode> = {
  "pick-doctor": PickDoctor,
  pay: Pay,
  "call-audio": CallAudio,
  "call-video": CallVideo,
  "rx-write": RxWrite,
  "rx-send": RxSend,
  "rx-view": RxView,
  address: Address,
  "send-request": SendRequest,
  accept: Accept,
  "map-track": MapTrack,
  arrive: Arrive,
  "nurse-type": NurseType,
  calendar: CalendarScene,
  "physio-category": PhysioCategory,
  availability: Availability,
  session: Session,
  "emergency-tap": EmergencyTap,
  "choose-ambulance": ChooseAmbulance,
  "rx-upload": RxUpload,
  "pharmacy-choose": PharmacyChoose,
  "pharmacy-accept": PharmacyAccept,
  handover: Handover,
};

/** Draws one scene. Decorative: callers wrap it in an aria-hidden <svg>. */
export function SceneArt({ scene }: { scene: StoryScene }) {
  const Component = SCENES[scene.kind];
  return <Component scene={scene} />;
}

