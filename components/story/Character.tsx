import { useId, type ReactNode } from "react";
import { At, Fx } from "@/components/story/fx";

/**
 * One shared, original flat-vector character. Roles change colours, hair and
 * clothing; poses change where the arms and hands are. Everything is drawn in
 * a 120 x 200 box (origin top-left): head near the top, torso cropped at the
 * bottom so the figure can stand "behind" the edge of the scene.
 *
 * Server-safe (no hooks except `useId`): idle micro-motion (breathing, blinking,
 * head tilt, talking) is CSS only and is switched on by the stage.
 */

export type CharacterRole =
  | "patient"
  | "patientB"
  | "doctor"
  | "doctorB"
  | "nurse"
  | "physio"
  | "pharmacist"
  | "driver";

type HairStyle = "long" | "short" | "bun" | "curly" | "helmet" | "grey";
type Outfit = "crew" | "collar" | "coat" | "scrubs" | "polo" | "jacket";

interface RoleStyle {
  skin: string;
  shade: string;
  hair: string;
  hairStyle: HairStyle;
  outfit: Outfit;
  top: string;
  trim: string;
  /** Shirt under a coat. */
  under?: string;
  beard?: boolean;
  glasses?: boolean;
  stethoscope?: boolean;
}

/* A varied cast with one consistent drawing style. */
const ROLES: Record<CharacterRole, RoleStyle> = {
  patient: {
    skin: "#C98B65",
    shade: "#B4744F",
    hair: "#2A1B16",
    hairStyle: "long",
    outfit: "crew",
    top: "#F3917F",
    trim: "#E27867",
  },
  patientB: {
    skin: "#E6B995",
    shade: "#D0A07B",
    hair: "#B8BEC8",
    hairStyle: "grey",
    outfit: "collar",
    top: "#7790C4",
    trim: "#5F78AE",
    glasses: true,
  },
  doctor: {
    skin: "#8D5A3B",
    shade: "#794A2D",
    hair: "#1E1613",
    hairStyle: "short",
    outfit: "coat",
    top: "#FFFFFF",
    trim: "#DCE3EC",
    under: "#58A6C2",
    stethoscope: true,
  },
  doctorB: {
    skin: "#E9C09C",
    shade: "#D3A783",
    hair: "#3A2A24",
    hairStyle: "long",
    outfit: "coat",
    top: "#FFFFFF",
    trim: "#DCE3EC",
    under: "#8E7CC3",
    stethoscope: true,
  },
  nurse: {
    skin: "#EDBE9C",
    shade: "#D8A582",
    hair: "#4B2F23",
    hairStyle: "bun",
    outfit: "scrubs",
    top: "#5DBBAF",
    trim: "#47A196",
  },
  physio: {
    skin: "#D7A27C",
    shade: "#C08A64",
    hair: "#2C221E",
    hairStyle: "short",
    outfit: "polo",
    top: "#3E5E8F",
    trim: "#2F4A74",
    beard: true,
  },
  pharmacist: {
    skin: "#F1C9AA",
    shade: "#DCB190",
    hair: "#7A4331",
    hairStyle: "curly",
    outfit: "coat",
    top: "#FFFFFF",
    trim: "#DCE3EC",
    under: "#7BC49A",
  },
  driver: {
    skin: "#A9714F",
    shade: "#945D3C",
    hair: "#2F3A4A",
    hairStyle: "helmet",
    outfit: "jacket",
    top: "#F5A24C",
    trim: "#DD8A35",
  },
};

/* Arms: [elbowX, elbowY, handX, handY]. Shoulders are at (16,100) and (104,100). */
type Arm = readonly [number, number, number, number];
const SHOULDER_L = [16, 100] as const;
const SHOULDER_R = [104, 100] as const;

const POSES = {
  idle: { l: [6, 150, 10, 196], r: [114, 150, 110, 196] },
  /** Right hand holds a phone in front of the chest. */
  phone: { l: [6, 150, 10, 196], r: [116, 150, 88, 128] },
  /** Right hand holds a phone to the ear. */
  ear: { l: [6, 150, 10, 196], r: [118, 150, 91, 62] },
  /** Right hand raised in a wave. */
  wave: { l: [6, 150, 10, 196], r: [124, 134, 118, 66] },
  /** Both hands in front, holding something. */
  hold: { l: [12, 150, 50, 142], r: [108, 150, 70, 142] },
  /** Right arm reaches out to point at something. */
  point: { l: [6, 150, 10, 196], r: [130, 126, 168, 104] },
  /** Right arm held out low, handing something over. */
  give: { l: [6, 150, 10, 196], r: [128, 152, 164, 150] },
  /** Both arms up. */
  cheer: { l: [-6, 88, -4, 38], r: [126, 88, 124, 38] },
} satisfies Record<string, { l: Arm; r: Arm }>;

export type Pose = keyof typeof POSES;

/** Where the right hand ends up for a pose (for placing props in local coordinates). */
export function handOf(pose: Pose, side: "l" | "r" = "r") {
  const [, , x, y] = POSES[pose][side];
  return { x, y };
}

const INK = "#2B2F3A";
const MOUTH = "#7C3F30";

/* --- hair ------------------------------------------------------------- */

function HairBack({ style, color }: { style: HairStyle; color: string }) {
  switch (style) {
    case "long":
      return (
        <path
          d="M33 40Q29 8 60 7Q91 8 87 40L94 112Q94 122 84 122H36Q26 122 26 112Z"
          fill={color}
        />
      );
    case "bun":
      return <circle cx="60" cy="9" r="11" fill={color} />;
    case "curly":
      return (
        <g fill={color}>
          <circle cx="36" cy="30" r="12" />
          <circle cx="84" cy="30" r="12" />
          <circle cx="40" cy="48" r="9" />
          <circle cx="80" cy="48" r="9" />
        </g>
      );
    default:
      return null;
  }
}

function HairFront({ style, color }: { style: HairStyle; color: string }) {
  switch (style) {
    case "long":
      return (
        <path
          d="M36 42Q34 12 60 11Q86 12 84 42Q80 26 64 24Q46 30 36 42Z"
          fill={color}
        />
      );
    case "short":
      return (
        <path
          d="M37 38Q35 12 60 11Q85 12 83 38Q78 24 60 24Q44 24 37 38Z"
          fill={color}
        />
      );
    case "grey":
      return (
        <path
          d="M37 36Q36 14 60 13Q84 14 83 36Q80 26 72 22Q58 18 46 24Q40 28 37 36Z"
          fill={color}
        />
      );
    case "bun":
      return (
        <path
          d="M36 42Q34 12 60 11Q86 12 84 42Q82 28 66 24Q50 28 36 42Z"
          fill={color}
        />
      );
    case "curly":
      return (
        <g fill={color}>
          <circle cx="44" cy="20" r="10" />
          <circle cx="58" cy="15" r="11" />
          <circle cx="73" cy="20" r="10" />
          <circle cx="82" cy="30" r="7" />
          <circle cx="38" cy="30" r="7" />
        </g>
      );
    case "helmet":
      return (
        <g>
          <path d="M34 42Q31 6 60 5Q89 6 86 42Z" fill={color} />
          <path d="M34 36Q60 30 86 36L86 42H34Z" fill="#F5A24C" />
          <path d="M44 34Q60 28 76 34" stroke="#fff" strokeWidth="2" fill="none" opacity=".6" />
        </g>
      );
  }
}

/* --- outfits ---------------------------------------------------------- */

const TORSO = "M4 200V124Q4 92 38 88L52 86H68L82 88Q116 92 116 124V200Z";

function Outfit({ role, r }: { role: CharacterRole; r: RoleStyle }) {
  switch (r.outfit) {
    case "crew":
      return <path d="M43 87Q60 110 77 87Z" fill={r.skin} />;
    case "collar":
      return (
        <g>
          <path d="M50 87L60 108L70 87Z" fill={r.skin} />
          <path d="M49 86L40 98L59 106Z" fill={r.trim} />
          <path d="M71 86L80 98L61 106Z" fill={r.trim} />
          <path d="M60 108V200" stroke={r.trim} strokeWidth="2" />
        </g>
      );
    case "coat":
      return (
        <g>
          <path d="M46 87L60 128L74 87Z" fill={r.under} />
          <path d="M52 87L60 102L68 87Z" fill={r.skin} />
          <path d="M46 87L58 134L60 200" stroke={r.trim} strokeWidth="2" fill="none" />
          <path d="M74 87L62 134L60 200" stroke={r.trim} strokeWidth="2" fill="none" />
          {r.stethoscope && (
            <g fill="none" stroke="#4B5563" strokeWidth="3.2" strokeLinecap="round">
              <path d="M42 90Q36 138 62 142Q82 138 78 90" />
              <circle cx="62" cy="144" r="5.5" fill="#9CA3AF" stroke="none" />
            </g>
          )}
          {role === "pharmacist" && (
            <path
              d="M91 128h5v-5h5v5h5v5h-5v5h-5v-5h-5z"
              fill="#34A06B"
            />
          )}
        </g>
      );
    case "scrubs":
      return (
        <g>
          <path d="M48 87L60 112L72 87Z" fill={r.skin} />
          <path d="M48 87L60 112L72 87" stroke={r.trim} strokeWidth="3" fill="none" strokeLinejoin="round" />
          <rect x="82" y="132" width="20" height="18" rx="4" fill={r.trim} />
          <path d="M88 141h8M92 137v8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case "polo":
      return (
        <g>
          <path d="M52 87L60 102L68 87Z" fill={r.skin} />
          <path d="M50 86L42 98L58 108L60 100Z" fill={r.trim} />
          <path d="M70 86L78 98L62 108L60 100Z" fill={r.trim} />
          <path d="M60 104V150" stroke={r.trim} strokeWidth="2.4" />
        </g>
      );
    case "jacket":
      return (
        <g>
          <path d="M50 86L44 96L60 104L76 96L70 86Z" fill={r.trim} />
          <path d="M60 100V200" stroke={r.trim} strokeWidth="2.6" />
          <rect x="4" y="146" width="112" height="9" fill="#fff" opacity=".85" />
        </g>
      );
  }
}

/* --- parts shared with Avatar ----------------------------------------- */

function Face({ r, talking }: { r: RoleStyle; talking: boolean }) {
  return (
    <g>
      <circle cx="38" cy="44" r="5.5" fill={r.skin} />
      <circle cx="82" cy="44" r="5.5" fill={r.skin} />
      <ellipse cx="60" cy="42" rx="22" ry="25" fill={r.skin} />
      {r.beard && (
        <path
          d="M38 46Q38 78 60 79Q82 78 82 46Q78 64 60 64Q42 64 38 46Z"
          fill={r.hair}
        />
      )}
      <circle cx="46" cy="53" r="4.2" fill="#FF7A70" opacity=".22" />
      <circle cx="74" cy="53" r="4.2" fill="#FF7A70" opacity=".22" />
      <Fx a="blink">
        <ellipse cx="51" cy="42" rx="2.5" ry="3.1" fill={INK} />
        <ellipse cx="69" cy="42" rx="2.5" ry="3.1" fill={INK} />
      </Fx>
      <path
        d="M45 34Q51 30.5 56 34M64 34Q69 30.5 75 34"
        stroke={r.hairStyle === "grey" ? "#8F96A3" : r.hair}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M60 45Q57.5 50 61 51" stroke={r.shade} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {talking ? (
        <Fx a="talk">
          <ellipse cx="60" cy="57" rx="5" ry="3.6" fill={MOUTH} />
        </Fx>
      ) : (
        <path d="M52 55Q60 62 68 55" stroke={MOUTH} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      )}
      {r.glasses && (
        <g fill="none" stroke={INK} strokeWidth="1.8">
          <circle cx="51" cy="42" r="7.5" />
          <circle cx="69" cy="42" r="7.5" />
          <path d="M58.5 42H61.5" />
        </g>
      )}
    </g>
  );
}

/* --- Character -------------------------------------------------------- */

function ArmPath({ shoulder, arm, r }: { shoulder: readonly [number, number]; arm: Arm; r: RoleStyle }) {
  const d = `M${shoulder[0]} ${shoulder[1]}L${arm[0]} ${arm[1]}L${arm[2]} ${arm[3]}`;
  const outlined = r.outfit === "coat";
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {outlined && <path d={d} stroke={r.trim} strokeWidth="19" />}
      <path d={d} stroke={r.top} strokeWidth="16" />
    </g>
  );
}

export function Character({
  role,
  pose = "idle",
  talking = false,
  x = 0,
  y = 0,
  s = 1,
  flip = false,
  waving = false,
  children,
}: {
  role: CharacterRole;
  pose?: Pose;
  /** Mouth moves (someone speaking). */
  talking?: boolean;
  x?: number;
  y?: number;
  s?: number;
  flip?: boolean;
  /** Animate the raised hand (use with pose="wave"). */
  waving?: boolean;
  /** Held props, in the character's 120 x 200 coordinates, drawn between sleeve and hand. */
  children?: ReactNode;
}) {
  const r = ROLES[role];
  const arms = POSES[pose];
  const origin = flip ? x + 120 * s : x;

  const hand = (a: Arm, key: string) => (
    <circle key={key} cx={a[2]} cy={a[3]} r="8.8" fill={r.skin} />
  );

  return (
    <At x={origin} y={y} s={s} flip={flip}>
      <Fx a="breathe">
        <HairBack style={r.hairStyle} color={r.hair} />
        <rect x="51" y="58" width="18" height="34" rx="8" fill={r.shade} />
        <path d={TORSO} fill={r.top} stroke={r.outfit === "coat" ? r.trim : "none"} strokeWidth="1.6" />
        <Outfit role={role} r={r} />
        <Fx a="tilt">
          <Face r={r} talking={talking} />
          <HairFront style={r.hairStyle} color={r.hair} />
        </Fx>
        <ArmPath shoulder={SHOULDER_L} arm={arms.l} r={r} />
        <ArmPath shoulder={SHOULDER_R} arm={arms.r} r={r} />
        {children}
        {hand(arms.l, "l")}
        {waving ? <Fx a="handwave">{hand(arms.r, "r")}</Fx> : hand(arms.r, "r")}
      </Fx>
    </At>
  );
}

/** Round head-and-shoulders portrait (doctor cards, map markers). */
export function Avatar({
  role,
  cx,
  cy,
  r: radius,
  bg = "#E8EEF5",
}: {
  role: CharacterRole;
  cx: number;
  cy: number;
  r: number;
  bg?: string;
}) {
  const id = useId();
  const r = ROLES[role];
  const k = radius / 40;
  return (
    <g>
      <clipPath id={id}>
        <circle cx={cx} cy={cy} r={radius} />
      </clipPath>
      <circle cx={cx} cy={cy} r={radius} fill={bg} />
      <g clipPath={`url(#${id})`}>
        <At x={cx - 60 * k * 0.72} y={cy - 44 * k * 0.72} s={k * 0.72}>
          <HairBack style={r.hairStyle} color={r.hair} />
          <rect x="51" y="58" width="18" height="34" rx="8" fill={r.shade} />
          <path d={TORSO} fill={r.top} stroke={r.outfit === "coat" ? r.trim : "none"} strokeWidth="1.6" />
          <Outfit role={role} r={r} />
          <Face r={r} talking={false} />
          <HairFront style={r.hairStyle} color={r.hair} />
        </At>
      </g>
    </g>
  );
}
