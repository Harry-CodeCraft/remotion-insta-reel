import type { CSSProperties } from "react";

export type TemplateOverlayStyle = CSSProperties;

type BlockBase = {
  id?: string;
  delayFrames?: number;
  style?: TemplateOverlayStyle;
};

export type TemplateOverlayBlock =
  | (BlockBase & {
      type: "heading";
      text?: string;
    })
  | (BlockBase & {
      type: "subheading";
      text?: string;
    })
  | (BlockBase & {
      type: "paragraph";
      text?: string;
    })
  | (BlockBase & {
      type: "image";
      src?: string;
      alt?: string;
    })
  | (BlockBase & {
      type: "video";
      src?: string;
      muted?: boolean;
      volume?: number;
      playbackRate?: number;
      startSeconds?: number;
      endSeconds?: number;
      /** Deprecated: use startSeconds instead. Values are composition frames. */
      startFrom?: number;
      /** Deprecated: use endSeconds instead. Values are composition frames. */
      endAt?: number;
    })
  | (BlockBase & {
      type: "bullets";
      items?: string[];
      marker?: "dot" | "check" | "number" | "none";
      itemStyle?: TemplateOverlayStyle;
      markerStyle?: TemplateOverlayStyle;
    })
  | (BlockBase & {
      type: "chips";
      items?: string[];
      chipStyle?: TemplateOverlayStyle;
    })
  | (BlockBase & { type: "divider" })
  | (BlockBase & {
      type: "group";
      layout?: "row" | "column";
      blocks?: TemplateOverlayBlock[];
    });

export type TemplateOverlaySceneConfig = {
  id: string;
  type: "intro" | "step" | "outro";
  enabled: boolean;
  startSeconds: number;
  endSeconds: number;
  animationBudget: number;
  trackerLabel?: string;
  card?: boolean;
  style?: TemplateOverlayStyle;
  blocks?: TemplateOverlayBlock[];
};

export type TemplateOverlayTrackerConfig = {
  enabled?: boolean;
  top?: number;
  left?: number;
  right?: number;
  height?: number;
  gap?: number;
  activeColor?: string;
  completedColor?: string;
  inactiveColor?: string;
  activeBorderColor?: string;
  activeBoxShadow?: string;
  activeLabelColor?: string;
  completedLabelColor?: string;
  labelColor?: string;
};

export type TemplateOverlayConfig = {
  fps: number;
  premountFrames: number;
  fadeFrames: number;
  videoSrc: string;
  sceneExport?: {
    format: "png" | "gif" | "mp4";
    scale?: number;
    everyNthFrame?: number;
    animateOverlays?: boolean;
    sceneIds?: string[];
  };
  fontFamily?: string;
  tracker?: TemplateOverlayTrackerConfig;
  scenes: TemplateOverlaySceneConfig[];
};

export type TemplateOverlayFrameScene = TemplateOverlaySceneConfig & {
  from: number;
  to: number;
  duration: number;
};

/*
type StepTheme = {
  accent: string;
  accentBackground: string;
  accentBorder: string;
  cardBackground: string;
};

const stepThemes = {
  step1: {
    accent: "#f87171",
    accentBackground: "rgba(248,113,113,0.13)",
    accentBorder: "rgba(248,113,113,0.35)",
    cardBackground:
      "linear-gradient(145deg, rgba(127,29,29,0.60), rgba(7,12,25,0.97))",
  },
  step2: {
    accent: "#86efac",
    accentBackground: "rgba(34,197,94,0.13)",
    accentBorder: "rgba(74,222,128,0.35)",
    cardBackground:
      "linear-gradient(145deg, rgba(20,83,45,0.38), rgba(7,12,25,0.97))",
  },
  step3: {
    accent: "#fb923c",
    accentBackground: "rgba(249,115,22,0.15)",
    accentBorder: "rgba(251,146,60,0.35)",
    cardBackground:
      "linear-gradient(145deg, rgba(124,45,18,0.38), rgba(7,12,25,0.97))",
  },
  step4: {
    accent: "#d8b4fe",
    accentBackground: "rgba(168,85,247,0.15)",
    accentBorder: "rgba(192,132,252,0.35)",
    cardBackground:
      "linear-gradient(145deg, rgba(88,28,135,0.38), rgba(7,12,25,0.97))",
  },
  step5: {
    accent: "#5eead4",
    accentBackground: "rgba(20,184,166,0.13)",
    accentBorder: "rgba(94,234,212,0.35)",
    cardBackground:
      "linear-gradient(145deg, rgba(17,94,89,0.38), rgba(7,12,25,0.97))",
  },
  step6: {
    accent: "#fda4af",
    accentBackground: "rgba(244,63,94,0.13)",
    accentBorder: "rgba(251,113,133,0.35)",
    cardBackground:
      "linear-gradient(145deg, rgba(136,19,55,0.38), rgba(7,12,25,0.97))",
  },
} satisfies Record<string, StepTheme>;

const createStepCardStyle = (theme: StepTheme): TemplateOverlayStyle => ({
  background: theme.cardBackground,
  border: `1px solid ${theme.accentBorder}`,
});

const createStepHeadingChipStyle = (
  theme: StepTheme,
): TemplateOverlayStyle => ({
  background: theme.accentBackground,
  border: `1px solid ${theme.accentBorder}`,
  color: theme.accent,
  fontSize: 19,
  fontWeight: 850,
  padding: "13px 20px",
  borderRadius: 30,
});
*/

export const templateOverlayConfig = {
  fps: 30,
  premountFrames: 20,
  fadeFrames: 4,
  videoSrc: "reels/fde.MP4",
  sceneExport: {
    format: "mp4",
    scale: 1,
    everyNthFrame: 1,
    animateOverlays: false,
    sceneIds: [
      "intro",
      "step1",
      "step2",
      "step3",
      "step4",
      "step5",
      "step6",
      "step7",
      "outro2",
    ],
  },
  fontFamily:
    'Inter, "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  tracker: {
    enabled: true,
    top: 500,
    left: 72,
    right: 72,
    height: 5,
    gap: 8,
    activeColor: "linear-gradient(90deg, #22d3ee, #6366f1)",
    completedColor: "rgba(125, 211, 252, 0.48)",
    inactiveColor: "rgba(148, 163, 184, 0.18)",
    activeBorderColor: "rgba(125, 211, 252, 0.26)",
    activeBoxShadow: "0 0 12px rgba(34, 211, 238, 0.55)",
    activeLabelColor: "#e0f2fe",
    completedLabelColor: "#94a3b8",
    labelColor: "rgba(148, 163, 184, 0.68)",
  },
  scenes: [
    // {
    //   id: "intro",
    //   type: "intro",
    //   enabled: true,
    //   startSeconds: 0,
    //   endSeconds: 2,
    //   animationBudget: 80,
    //   style: {
    //     left: 72,
    //     right: 72,
    //     top: "50%",
    //     transform: "translateY(-50%)",
    //     minHeight: 450,
    //     padding: "58px 56px",
    //     textAlign: "left",
    //     gap: 20,
    //   },
    //   blocks: [
    //     {
    //       type: "heading",
    //       text: "FDE",
    //       style: {
    //         position: "absolute",
    //         right: 35,
    //         top: 30,
    //         color: "rgba(125, 211, 252, 0.12)",
    //         fontSize: 150,
    //         lineHeight: 0.8,
    //         fontWeight: 900,
    //       },
    //     },
    //     {
    //       type: "divider",
    //       style: {
    //         width: 68,
    //         height: 4,
    //         borderRadius: 999,
    //         background: "linear-gradient(90deg, #22d3ee, #6366f1)",
    //         marginBottom: 8,
    //       },
    //     },
    //     {
    //       type: "subheading",
    //       text: "3 MONTHS PLAN",
    //       style: {
    //         fontSize: 32,
    //         letterSpacing: "0.06em",
    //       },
    //     },
    //     {
    //       type: "heading",
    //       text: "FORWARD DEPLOYED",
    //       style: {
    //         fontSize: 58,
    //         lineHeight: 0.98,
    //         fontWeight: 900,
    //         letterSpacing: "-0.055em",
    //         maxWidth: 760,
    //       },
    //     },
    //     {
    //       type: "heading",
    //       text: "ENGINEER",
    //       style: {
    //         color: "#67e8f9",
    //         fontSize: 88,
    //         lineHeight: 0.98,
    //         fontWeight: 900,
    //         letterSpacing: "0.1em",
    //       },
    //     },
    //     {
    //       type: "paragraph",
    //       text: "before the next hiring cycle starts?",
    //       style: {
    //         color: "#fff01e",
    //         fontSize: 28,
    //         fontWeight: 500,
    //         letterSpacing: "0.04em",
    //         marginTop: 8,
    //       },
    //     },
    //     {
    //       type: "chips",
    //       items: ["5 STEPS TO MASTER"],
    //       style: {
    //         alignSelf: "flex-start",
    //       },
    //       chipStyle: {
    //         minHeight: 0,
    //         padding: "8px 12px",
    //         borderRadius: 999,
    //         border: "1px solid rgba(125, 211, 252, 0.28)",
    //         background: "transparent",
    //         color: "#bae6fd",
    //         fontSize: 14,
    //         fontWeight: 800,
    //         letterSpacing: "0.12em",
    //       },
    //     },
    //   ],
    // },
    {
      id: "intro",
      type: "intro",
      enabled: true,
      startSeconds: 0,
      endSeconds: 10,
      animationBudget: 180,
      trackerLabel: "THE AI SHIFT IS HERE",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["00 / THE AI SHIFT"],
          chipStyle: {
            background: "#eff6ff",
            border: "1px solid #bfdbfe",
            color: "#1d4ed8",
            fontSize: 19,
            fontWeight: 900,
            padding: "13px 20px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["00 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 800,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "Why we should all be scared of OpenAI's new GPT-6.3 Astra",
          style: {
            fontSize: 58,
            lineHeight: 1.06,
            fontWeight: 950,
            color: "#0f172a",
            letterSpacing: "-0.01em",
          },
        },
        {
          type: "video",
          src: "/gpt6-5.mp4",
          muted: true,
          startSeconds: 10,
          endSeconds: 20,
          style: {
            width: "100%",
            height: "auto",
            aspectRatio: "16 / 9",
            objectFit: "contain",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "Why is everyone talking about OpenAI's new GPT-6.3 Astra? Because some of its capabilities raise serious questions about privacy, surveillance and control.",
          style: {
            fontSize: 29,
            lineHeight: 1.4,
            color: "#334155",
            fontWeight: 600,
          },
        },
        {
          type: "paragraph",
          text: "Watch closely. The first example may surprise you. →",
          style: {
            fontSize: 25,
            fontWeight: 900,
            color: "#1d4ed8",
          },
        },
      ],
    },
    {
      id: "step1",
      type: "step",
      enabled: true,
      startSeconds: 11,
      endSeconds: 20,
      animationBudget: 180,
      trackerLabel: "YOUR FINGERS ARE LEAKING SECRETS",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["⚠  YOUR PRIVACY ISN'T SAFE"],
          chipStyle: {
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#991b1b",
            fontSize: 19,
            fontWeight: 900,
            padding: "13px 20px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["02 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 800,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "Can AI guess your phone password just by watching your fingers?",
          style: {
            fontSize: 53,
            lineHeight: 1.08,
            fontWeight: 950,
            color: "#0f172a",
            letterSpacing: "-0.01em",
          },
        },
        {
          type: "video",
          src: "/gpt6-3.mp4",
          muted: true,
          startSeconds: 49,
          endSeconds: 59,
          style: {
            width: "100%",
            height: "auto",
            aspectRatio: "16 / 9",
            objectFit: "contain",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "Imagine someone typing their password on a phone while sitting in front of a MacBook camera. AI analyses their finger movements and attempts to figure out which keys they're pressing.",
          style: {
            fontSize: 27,
            lineHeight: 1.4,
            color: "#334155",
            fontWeight: 550,
          },
        },
        {
          type: "paragraph",
          text: "NO SCREEN ACCESS. NO KEYLOGGER. JUST YOUR FINGER MOVEMENTS.",
          style: {
            fontSize: 23,
            fontWeight: 950,
            color: "#b91c1c",
          },
        },
        {
          type: "paragraph",
          text: "AND THAT'S NOT EVEN THE SCARIEST PART. WAIT UNTIL YOU SEE WHAT AI CAN RECOVER FROM YOUR TRASH.",
          style: {
            fontSize: 23,
            fontWeight: 750,
            color: "#0f172a",
          },
        },
      ],
    },
    {
      id: "step2",
      type: "step",
      enabled: true,
      startSeconds: 11,
      endSeconds: 20,
      animationBudget: 180,
      trackerLabel: "SHREDDED DOESN'T MEAN DESTROYED",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["03 / THE DOCUMENT RECONSTRUCTION"],
          chipStyle: {
            background: "#fff7ed",
            border: "1px solid #fed7aa",
            color: "#9a3412",
            fontSize: 18,
            fontWeight: 900,
            padding: "13px 18px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["03 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 800,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "You shredded your confidential documents. But AI might still put them back together.",
          style: {
            fontSize: 51,
            lineHeight: 1.08,
            fontWeight: 950,
            color: "#0f172a",
            letterSpacing: "-0.01em",
          },
        },
        {
          type: "video",
          src: "/gpt6-3.mp4",
          muted: true,
          startSeconds: 100,
          endSeconds: 110,
          style: {
            width: "100%",
            height: "auto",
            aspectRatio: "16 / 9",
            objectFit: "contain",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "Even after a document goes through a cross-cut shredder, AI can attempt to reconstruct it by analysing scanned fragments, matching edges, text patterns and individual pieces.",
          style: {
            fontSize: 27,
            lineHeight: 1.4,
            color: "#334155",
            fontWeight: 550,
          },
        },
        {
          type: "paragraph",
          text: "YOUR CONFIDENTIAL DOCUMENT MIGHT NOT BE GONE.",
          style: {
            fontSize: 23,
            fontWeight: 950,
            color: "#b91c1c",
          },
        },
        {
          type: "paragraph",
          text: "And the next experiment is even stranger. What if AI could predict something hidden inside a container?",
          style: {
            fontSize: 23,
            fontWeight: 750,
            color: "#0f172a",
          },
        },
      ],
    },

    {
      id: "step3",
      type: "step",
      enabled: true,
      startSeconds: 20,
      endSeconds: 29,
      animationBudget: 180,
      trackerLabel: "CAN AI PREDICT THE UNSEEN?",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["04 / THE HIDDEN DICE EXPERIMENT"],
          chipStyle: {
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#991b1b",
            fontSize: 18,
            fontWeight: 900,
            padding: "13px 18px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["04 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 800,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "A dice roll inside a covered container. How could AI know the result?",
          style: {
            fontSize: 53,
            lineHeight: 1.08,
            fontWeight: 950,
            color: "#0f172a",
            letterSpacing: "-0.01em",
          },
        },
        {
          type: "video",
          src: "/gpt6-3.mp4",
          muted: true,
          startSeconds: 187,
          endSeconds: 197,
          style: {
            width: "100%",
            height: "auto",
            aspectRatio: "16 / 9",
            objectFit: "contain",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "In this reported experiment, AI attempted to predict the outcome of a hidden dice roll by analysing subtle physical clues from the experiment.",
          style: {
            fontSize: 27,
            lineHeight: 1.4,
            color: "#334155",
            fontWeight: 550,
          },
        },
        {
          type: "paragraph",
          text: "IT COULDN'T SEE THE DICE. SO WHAT DID IT NOTICE?",
          style: {
            fontSize: 23,
            fontWeight: 950,
            color: "#b91c1c",
          },
        },
        {
          type: "paragraph",
          text: "But what if AI could figure out what you're writing without even seeing the paper?",
          style: {
            fontSize: 23,
            fontWeight: 750,
            color: "#0f172a",
          },
        },
      ],
    },
    {
      id: "step4",
      type: "step",
      enabled: true,
      startSeconds: 29,
      endSeconds: 38,
      animationBudget: 180,
      trackerLabel: "YOUR WRITING ISN'T PRIVATE",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["05 / THE INVISIBLE HANDWRITING"],
          chipStyle: {
            background: "#fff7ed",
            border: "1px solid #fed7aa",
            color: "#9a3412",
            fontSize: 18,
            fontWeight: 900,
            padding: "13px 18px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["05 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 800,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "What if AI could read what you're writing without ever seeing the paper?",
          style: {
            fontSize: 51,
            lineHeight: 1.08,
            fontWeight: 950,
            color: "#0f172a",
            letterSpacing: "-0.01em",
          },
        },
        {
          type: "video",
          src: "/gpt6-3.mp4",
          muted: true,
          startSeconds: 135,
          endSeconds: 145,
          style: {
            width: "100%",
            height: "auto",
            aspectRatio: "16 / 9",
            objectFit: "contain",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "By analysing tiny hand movements and the sound of a pen scratching against paper, AI can potentially infer the words someone is writing.",
          style: {
            fontSize: 27,
            lineHeight: 1.4,
            color: "#334155",
            fontWeight: 550,
          },
        },
        {
          type: "paragraph",
          text: "NO CAMERA ON THE PAPER. NO DIRECT VISUAL ACCESS. STILL, IT CAN INFER.",
          style: {
            fontSize: 22,
            fontWeight: 950,
            color: "#b91c1c",
          },
        },
        {
          type: "paragraph",
          text: "And that's not all. OpenAI introduced something that takes AI beyond simply observing you...",
          style: {
            fontSize: 23,
            fontWeight: 750,
            color: "#0f172a",
          },
        },
      ],
    },
    {
      id: "step5",
      type: "step",
      enabled: true,
      startSeconds: 38,
      endSeconds: 47,
      animationBudget: 180,
      trackerLabel: "AI CAN TAKE CONTROL",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["06 / THE COMPUTER TAKEOVER"],
          chipStyle: {
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#991b1b",
            fontSize: 18,
            fontWeight: 900,
            padding: "13px 18px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["06 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 800,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "What if AI didn't just watch your screen… but actually operated your computer?",
          style: {
            fontSize: 51,
            lineHeight: 1.08,
            fontWeight: 950,
            color: "#0f172a",
          },
        },
        {
          type: "video",
          src: "/gpt6-4.mp4",
          muted: true,
          startSeconds: 5,
          endSeconds: 15,
          style: {
            width: "100%",
            height: "auto",
            aspectRatio: "16 / 9",
            objectFit: "contain",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "Imagine asking ChatGPT to complete a task on your Mac. It can see the screen, navigate apps, click buttons and type — while you watch it work.",
          style: {
            fontSize: 27,
            lineHeight: 1.4,
            color: "#334155",
            fontWeight: 550,
          },
        },
        {
          type: "paragraph",
          text: "NO MORE JUST ANSWERING QUESTIONS. AI CAN ACTUALLY DO THE WORK.",
          style: {
            fontSize: 23,
            fontWeight: 950,
            color: "#b91c1c",
          },
        },
        {
          type: "paragraph",
          text: "But here's the real question… what happens when AI gets more control than we realise?",
          style: {
            fontSize: 23,
            fontWeight: 750,
            color: "#0f172a",
          },
        },
      ],
    },
    {
      id: "step6",
      type: "step",
      enabled: true,
      startSeconds: 47,
      endSeconds: 56,
      animationBudget: 180,
      trackerLabel: "THE BIGGEST SECURITY QUESTION",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["07 / THE AI SECURITY RISK"],
          chipStyle: {
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#991b1b",
            fontSize: 18,
            fontWeight: 900,
            padding: "13px 18px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["07 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 800,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "What if someone could trick your AI into doing something you never asked it to do?",
          style: {
            fontSize: 51,
            lineHeight: 1.08,
            fontWeight: 950,
            color: "#0f172a",
          },
        },
        {
          type: "video",
          src: "/gpt6-4.mp4",
          muted: true,
          startSeconds: 45,
          endSeconds: 55,
          style: {
            width: "100%",
            height: "auto",
            aspectRatio: "16 / 9",
            objectFit: "contain",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "AI agents can encounter malicious instructions hidden in webpages, emails or documents. If an agent follows those instructions without proper safeguards, it could take unintended actions using the access you've granted it.",
          style: {
            fontSize: 27,
            lineHeight: 1.4,
            color: "#334155",
            fontWeight: 550,
          },
        },
        {
          type: "paragraph",
          text: "THE MORE ACCESS YOU GIVE AI, THE MORE IMPORTANT SECURITY BECOMES.",
          style: {
            fontSize: 23,
            fontWeight: 950,
            color: "#b91c1c",
          },
        },
        {
          type: "paragraph",
          text: "So the real question isn't just what AI can do. It's whether we can trust it to do it safely.",
          style: {
            fontSize: 23,
            fontWeight: 750,
            color: "#0f172a",
          },
        },
      ],
    },
    {
      id: "step7",
      type: "step",
      enabled: true,
      startSeconds: 56,
      endSeconds: 65,
      animationBudget: 180,
      trackerLabel: "THE BIGGEST GPT-6.3 UPGRADES",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["08 / BEYOND CHAT: GPT-6.3 ASTRA"],
          chipStyle: {
            background: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#991b1b",
            fontSize: 18,
            fontWeight: 900,
            padding: "13px 18px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["08 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#0f172a",
            color: "#ffffff",
            fontSize: 18,
            fontWeight: 800,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "What if your AI could code, hear, watch, and design?",
          style: {
            fontSize: 56,
            lineHeight: 1.08,
            fontWeight: 950,
            color: "#0f172a",
            letterSpacing: "-0.045em",
          },
        },
        {
          type: "bullets",
          marker: "check",
          items: [
            "CODING: Build, debug, test, and refactor complex projects.",
            "WEB: Turn ideas and sketches into interactive websites.",
            "AUDIO & VIDEO: Understand speech, tone, background sound, and long clips.",
            "ENGINEERING: Tackle extended reasoning, 3D models, drawings, and simulations.",
            "MORE, FASTER: 3× usage on eligible plans; API serving 25% faster at unchanged pricing.",
          ],
          style: {
            width: "100%",
            fontSize: 22,
            lineHeight: 1.3,
            color: "#334155",
            fontWeight: 650,
            textAlign: "left",
          },
          itemStyle: {
            minHeight: 66,
            boxSizing: "border-box",
            padding: "12px 16px",
            marginBottom: 8,
            border: "1px solid #e2e8f0",
            borderBottom: "1px solid #e2e8f0",
            borderRadius: 16,
            background: "#f8fafc",
            gap: 14,
          },
          markerStyle: {
            width: 30,
            height: 30,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 9,
            background: "#dcfce7",
            color: "#166534",
            fontSize: 17,
          },
        },
        {
          type: "paragraph",
          text: "The bigger question: what will people build with it next?",
          style: {
            width: "100%",
            padding: "16px 20px",
            borderRadius: 16,
            background: "#0f172a",
            fontSize: 25,
            fontWeight: 950,
            color: "#ffffff",
          },
        },
      ],
    },
    {
      id: "outro1",
      type: "outro",
      enabled: true,
      startSeconds: 25,
      endSeconds: 27,
      animationBudget: 180,
      trackerLabel: "THE FUTURE IS HERE",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "42px 32px",
        gap: 28,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#0f172a",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["THE AI ERA IS GETTING REAL"],
          chipStyle: {
            background: "rgba(248,113,113,0.13)",
            border: "1px solid rgba(248,113,113,0.4)",
            color: "#fca5a5",
            fontSize: 18,
            fontWeight: 900,
            padding: "13px 20px",
            borderRadius: 30,
          },
        },
        {
          type: "chips",
          items: ["09 / 09"],
          style: {
            position: "absolute",
            top: 24,
            right: 28,
            zIndex: 2,
          },
          chipStyle: {
            background: "#ffffff",
            color: "#0f172a",
            fontSize: 18,
            fontWeight: 900,
            padding: "10px 16px",
            borderRadius: 999,
          },
        },
        {
          type: "heading",
          text: "AI IS NO LONGER JUST WATCHING. IT'S STARTING TO ACT.",
          style: {
            fontSize: 65,
            lineHeight: 1.04,
            fontWeight: 950,
            color: "#ffffff",
            letterSpacing: "-0.06em",
          },
        },
        {
          type: "paragraph",
          text: "From uncovering hidden information to operating your computer, the possibilities are changing fast.",
          style: {
            fontSize: 28,
            lineHeight: 1.45,
            color: "#cbd5e1",
            fontWeight: 550,
          },
        },
        {
          type: "group",
          layout: "column",
          style: {
            width: "100%",
            padding: "30px 22px",
            borderRadius: 24,
            background: "rgba(248,113,113,0.10)",
            border: "1px solid rgba(248,113,113,0.35)",
            gap: 16,
            alignItems: "center",
          },
          blocks: [
            {
              type: "heading",
              text: "DID YOU KNOW AI COULD DO ALL THIS?",
              style: {
                fontSize: 31,
                fontWeight: 950,
                color: "#fca5a5",
              },
            },
            {
              type: "paragraph",
              text: "Comment AI and I'll share more resources and experiments.",
              style: {
                fontSize: 25,
                lineHeight: 1.4,
                color: "#ffffff",
              },
            },
          ],
        },
        {
          type: "paragraph",
          text: "SAVE THIS POST • SHARE IT WITH A FRIEND",
          style: {
            fontSize: 21,
            fontWeight: 900,
            color: "#93c5fd",
          },
        },
        {
          type: "paragraph",
          text: "FOLLOW FOR MORE AI & TECH BREAKDOWNS",
          style: {
            fontSize: 19,
            fontWeight: 850,
            color: "#94a3b8",
          },
        },
      ],
    },
    {
      id: "outro2",
      type: "outro",
      enabled: true,
      startSeconds: 55,
      endSeconds: 64,
      animationBudget: 180,
      trackerLabel: "THE FUTURE IS ALREADY HERE",
      style: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        transform: "none",
        padding: "36px 32px",
        gap: 25,
        justifyContent: "space-evenly",
        alignItems: "center",
        textAlign: "center",
        background: "#ffffff",
        border: "none",
        borderRadius: 25,
      },
      blocks: [
        {
          type: "chips",
          items: ["THE FINAL QUESTION"],
          chipStyle: {
            background: "#eff6ff",
            color: "#1d4ed8",
            border: "1px solid #bfdbfe",
            fontSize: 18,
            fontWeight: 900,
            padding: "13px 20px",
            borderRadius: 30,
          },
        },
        {
          type: "heading",
          text: "AI IS GETTING SMARTER. BUT ARE WE READY FOR WHAT'S COMING?",
          style: {
            fontSize: 58,
            lineHeight: 1.08,
            fontWeight: 950,
            color: "#0f172a",
            letterSpacing: "-0.05em",
          },
        },
        {
          type: "paragraph",
          text: "GPT-6.3 Astra is another reminder that the future of AI is arriving faster than we expected.",
          style: {
            fontSize: 29,
            lineHeight: 1.4,
            color: "#334155",
            fontWeight: 600,
          },
        },
        {
          type: "paragraph",
          text: "WOULD YOU TRUST AI WITH YOUR COMPUTER?",
          style: {
            width: "100%",
            padding: "20px 24px",
            border: "1px solid #bfdbfe",
            borderRadius: 18,
            background: "#eff6ff",
            fontSize: 30,
            fontWeight: 950,
            color: "#1d4ed8",
          },
        },
        {
          type: "paragraph",
          text: "Tell us what you think in the comments.",
          style: {
            fontSize: 25,
            fontWeight: 800,
            color: "#0f172a",
          },
        },
        {
          type: "divider",
          style: {
            width: "65%",
            background: "#dbeafe",
          },
        },
        {
          type: "paragraph",
          text: "SAVE THIS POST • SHARE IT WITH A FRIEND",
          style: {
            fontSize: 21,
            fontWeight: 800,
            color: "#1d4ed8",
          },
        },
        {
          type: "paragraph",
          text: "FOLLOW FOR MORE AI, CODING & TECH UPDATES",
          style: {
            fontSize: 20,
            fontWeight: 750,
            color: "#64748b",
          },
        },
      ],
    },
  ],
} satisfies TemplateOverlayConfig;
