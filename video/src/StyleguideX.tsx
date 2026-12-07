import '@fontsource/geist-mono/500.css';
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const DURATION = 756; // 12.6 s @ 60 fps

// UI rectangle inside the 1920×1032 recording. Nothing outside it is ever shown.
const CROP = { x: 402, y: 174, w: 1116, h: 829 };
const SRC = { w: 1920, h: 1032 };
// Window height on screen at camera scale 1.
const BASE = 900 / CROP.h;
const MOVE = 45; // frames per camera move (750 ms)
const SPRING = { damping: 200 };

// Camera: at `frame` the camera starts springing toward {x, y, scale}.
// x/y = point of the crop (crop pixels) centered on screen; scale = zoom over BASE.
const CAMERA = [
  { frame: 0, x: 558, y: 414, scale: 1 }, // full grid
  { frame: 78, x: 320, y: 496, scale: 1.6 }, // TOKENS: Accent / Surface / Status
  { frame: 189, x: 427, y: 496, scale: 1.6 }, // TYPE: Display / Body / Data
  { frame: 300, x: 821, y: 330, scale: 2 }, // COMPONENTS: Buttons + Segmented
  { frame: 411, x: 690, y: 496, scale: 2 }, // MOTION: SlotText card
  { frame: 522, x: 558, y: 414, scale: 1 }, // STATES: full grid
];

// Recording segments: output frame `from` plays source seconds starting at `src`.
const SEGMENTS = [
  { from: 0, src: 0.5 }, // static grid
  { from: 300, src: 10.95 }, // List → Grid at 11.9 s, back at 12.8 s
  { from: 411, src: 13.47 }, // Refreshing… → Live at 14.5 s
  { from: 540, src: 22.17 }, // wallet dialog 22.7–23.6 s
  { from: 636, src: 24.25 }, // toasts at 24.4 s and 25.25 s
];

const LABELS = [
  { text: 'Tokens', from: 96, to: 186 },
  { text: 'Type', from: 207, to: 297 },
  { text: 'Components', from: 318, to: 408 },
  { text: 'Motion', from: 429, to: 519 },
  { text: 'States', from: 570, to: 708 },
];

const ENTER = 72;
const EXIT = 36;

const useCamera = (frame: number, fps: number) => {
  let { x, y, scale } = CAMERA[0];
  for (let i = 1; i < CAMERA.length; i++) {
    const k = CAMERA[i];
    const prev = CAMERA[i - 1];
    const p = spring({ frame: frame - k.frame, fps, config: SPRING, durationInFrames: MOVE });
    x += (k.x - prev.x) * p;
    y += (k.y - prev.y) * p;
    scale += (k.scale - prev.scale) * p;
  }
  return { x, y, scale };
};

const Label = ({ text, from, to }: { text: string; from: number; to: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p =
    spring({ frame: frame - from, fps, config: SPRING, durationInFrames: 24 }) -
    spring({ frame: frame - (to - 18), fps, config: SPRING, durationInFrames: 18 });
  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        bottom: 56,
        padding: '12px 20px',
        borderRadius: 999,
        background: 'rgba(10,10,10,0.72)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(16px)',
        fontFamily: 'Geist Mono',
        fontWeight: 500,
        fontSize: 24,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.6)',
        opacity: p,
        transform: `translateY(${(1 - p) * 8}px)`,
      }}
    >
      {text}
    </div>
  );
};

export const StyleguideX = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const cam = useCamera(frame, fps);

  // Window entrance and exit (exit mirrors entrance so the last frame matches the first).
  const appear =
    spring({ frame, fps, config: SPRING, durationInFrames: ENTER }) -
    spring({ frame: frame - (DURATION - EXIT), fps, config: SPRING, durationInFrames: EXIT - 1 });
  const s = BASE * cam.scale * interpolate(appear, [0, 1], [0.94, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 50% 50%, rgba(213,253,105,0.07), rgba(213,253,105,0) 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: CROP.w,
          height: CROP.h,
          transformOrigin: '0 0',
          transform: `translate(${width / 2 - cam.x * s}px, ${height / 2 - cam.y * s}px) scale(${s})`,
          opacity: appear,
          borderRadius: 20 / BASE,
          overflow: 'hidden',
          border: `${1 / BASE}px solid rgba(255,255,255,0.08)`,
          boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 12px 40px rgba(0,0,0,0.4)',
          backgroundColor: '#000',
        }}
      >
        {SEGMENTS.map((seg, i) => {
          const end = SEGMENTS[i + 1]?.from ?? DURATION;
          return (
            <Sequence key={seg.from} from={seg.from} durationInFrames={end - seg.from} layout="none">
              <OffthreadVideo
                src={staticFile('rate-desk-styleguide.mp4')}
                startFrom={Math.round(seg.src * fps)}
                muted
                style={{
                  position: 'absolute',
                  left: -CROP.x,
                  top: -CROP.y,
                  width: SRC.w,
                  height: SRC.h,
                  maxWidth: 'none',
                }}
              />
            </Sequence>
          );
        })}
      </div>
      {LABELS.map((l) => (
        <Label key={l.text} {...l} />
      ))}
    </AbsoluteFill>
  );
};
