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
      startFrom?: number;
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
  fontFamily?: string;
  tracker?: TemplateOverlayTrackerConfig;
  scenes: TemplateOverlaySceneConfig[];
};

export type TemplateOverlayFrameScene = TemplateOverlaySceneConfig & {
  from: number;
  to: number;
  duration: number;
};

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

export const templateOverlayConfig = {
  fps: 30,
  premountFrames: 20,
  fadeFrames: 4,
  videoSrc: "reels/fde.MP4",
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
      id: "step1",
      type: "step",
      enabled: true,
      startSeconds: 1,
      endSeconds: 2,
      animationBudget: 160,
      trackerLabel: "ESCAPE THE TRAP",
      style: {
        left: 72,
        right: 72,
        top: "50%",
        transform: "translateY(-50%)",
        padding: "32px 32px",
        gap: 24,
        alignItems: "center",
        textAlign: "center",
        ...createStepCardStyle(stepThemes.step1),
      },
      blocks: [
        {
          type: "chips",
          items: ["01  /  THE TUTORIAL TRAP"],
          chipStyle: createStepHeadingChipStyle(stepThemes.step1),
        },
        {
          type: "group",
          layout: "row",
          style: {
            width: "100%",
            gap: 12,
          },
          blocks: [
            {
              type: "image",
              src: "/code.png",
              alt: "Programming tutorial search results",
              style: {
                width: "calc(50% - 6px)",
                height: 250,
                objectFit: "cover",
                borderRadius: 22,
              },
            },
            {
              type: "image",
              src: "/code1.png",
              alt: "Programming tutorial recommendations",
              style: {
                width: "calc(50% - 6px)",
                height: 250,
                objectFit: "cover",
                borderRadius: 22,
              },
            },
          ],
        },
        {
          type: "heading",
          text: "Watching someone code isn't the same as knowing how to code.",
          style: {
            fontSize: 38,
            lineHeight: 1.12,
            fontWeight: 850,
            color: "#f8fafc",
            letterSpacing: "-0.035em",
          },
        },
        {
          type: "paragraph",
          text: "You feel productive because everything makes sense while someone explains it. But can you build it without following along?",
          style: {
            fontSize: 25,
            lineHeight: 1.45,
            color: "#cbd5e1",
          },
        },
        {
          type: "paragraph",
          text: "STOP CONFUSING WATCHING WITH LEARNING.",
          style: {
            fontSize: 21,
            fontWeight: 900,
            color: stepThemes.step1.accent,
            marginTop: 12,
          },
        },
      ],
    },
    {
      id: "step2",
      type: "step",
      enabled: true,
      startSeconds: 2,
      endSeconds: 3,
      animationBudget: 160,
      trackerLabel: "BUILD MORE",
      style: {
        left: 72,
        right: 72,
        top: "50%",
        transform: "translateY(-50%)",
        padding: "32px 32px",
        gap: 25,
        alignItems: "center",
        textAlign: "center",
        ...createStepCardStyle(stepThemes.step2),
      },
      blocks: [
        {
          type: "chips",
          items: ["02  /  THE GOLDEN RULE"],
          chipStyle: createStepHeadingChipStyle(stepThemes.step2),
        },
        {
          type: "heading",
          text: "WATCH LESS.\nBUILD MORE.",
          style: {
            fontSize: 76,
            lineHeight: 1.02,
            fontWeight: 950,
            color: "#f8fafc",
            letterSpacing: "-0.065em",
          },
        },
        {
          type: "group",
          layout: "row",
          style: {
            width: "100%",
            gap: 12,
          },
          blocks: [
            {
              type: "image",
              src: "/code3.jpeg",
              alt: "Developer writing code",
              style: {
                width: "calc(50% - 6px)",
                height: 280,
                objectFit: "cover",
                borderRadius: 22,
              },
            },
            {
              type: "image",
              src: "/code3-1.jpeg",
              alt: "Developer writing code",
              style: {
                width: "calc(50% - 6px)",
                height: 280,
                objectFit: "cover",
                borderRadius: 22,
              },
            },
          ],
        },
        {
          type: "heading",
          text: "Learn a concept. Close the tutorial. Build it yourself.",
          style: {
            fontSize: 37,
            lineHeight: 1.15,
            fontWeight: 850,
            color: "#f8fafc",
            letterSpacing: "-0.035em",
          },
        },
        {
          type: "paragraph",
          text: "Getting stuck is not failure. It's where actual learning begins.",
          style: {
            fontSize: 26,
            lineHeight: 1.4,
            color: "#cbd5e1",
          },
        },
        {
          type: "paragraph",
          text: "YOUR CODE. YOUR PROBLEMS. YOUR PROGRESS.",
          style: {
            fontSize: 20,
            fontWeight: 900,
            color: stepThemes.step2.accent,
            marginTop: 8,
          },
        },
      ],
    },
    {
      id: "step3",
      type: "step",
      enabled: true,
      startSeconds: 3,
      endSeconds: 4,
      animationBudget: 160,
      trackerLabel: "START SMALL",
      style: {
        left: 72,
        right: 72,
        top: "50%",
        transform: "translateY(-50%)",
        padding: "32px 32px",
        gap: 23,
        alignItems: "center",
        textAlign: "center",
        ...createStepCardStyle(stepThemes.step3),
      },
      blocks: [
        {
          type: "chips",
          items: ["03  /  START WITH ONE PROJECT"],
          chipStyle: createStepHeadingChipStyle(stepThemes.step3),
        },
        {
          type: "heading",
          text: "Don't build the next Instagram on day one.",
          style: {
            fontSize: 39,
            lineHeight: 1.12,
            fontWeight: 850,
            color: "#f8fafc",
            letterSpacing: "-0.035em",
          },
        },
        {
          type: "group",
          layout: "row",
          style: {
            width: "100%",
            gap: 12,
          },
          blocks: [
            {
              type: "image",
              src: "/code4.jpeg",
              alt: "Beginner software project dashboard",
              style: {
                width: "100%",
                height: 280,
                objectFit: "cover",
                borderRadius: 22,
              },
            },
            {
              type: "image",
              src: "/code4-1.jpeg",
              alt: "Beginner software project dashboard",
              style: {
                width: "100%",
                height: 280,
                objectFit: "cover",
                borderRadius: 22,
              },
            },
          ],
        },

        {
          type: "paragraph",
          text: "START WITH THESE:",
          style: {
            fontSize: 21,
            fontWeight: 900,
            color: stepThemes.step3.accent,
            letterSpacing: "0.08em",
          },
        },
        {
          type: "bullets",
          items: [
            "Todo application",
            "Weather application",
            "URL shortener",
            "Expense tracker",
            "Notes application",
          ],
          marker: "number",
          style: {
            width: "100%",
            fontSize: 25,
            lineHeight: 1.3,
            fontWeight: 700,
            color: "#e2e8f0",
          },
          markerStyle: {
            width: 54,
            height: 48,
            boxSizing: "border-box",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            background: stepThemes.step3.accentBackground,
            border: `1px solid ${stepThemes.step3.accentBorder}`,
            color: stepThemes.step3.accent,
            fontSize: 18,
            fontWeight: 900,
          },
          itemStyle: {
            minHeight: 54,
            gap: 14,
            textAlign: "left",
          },
        },
        {
          type: "paragraph",
          text: "FINISH IT. THEN MAKE IT BETTER.",
          style: {
            fontSize: 22,
            fontWeight: 900,
            color: stepThemes.step3.accent,
            marginTop: 8,
          },
        },
      ],
    },
    {
      id: "step4",
      type: "step",
      enabled: true,
      startSeconds: 4,
      endSeconds: 5,
      animationBudget: 180,
      trackerLabel: "THE 1:2 RULE",
      style: {
        left: 72,
        right: 72,
        top: "50%",
        transform: "translateY(-50%)",
        padding: "32px 32px",
        gap: 25,
        alignItems: "center",
        textAlign: "center",
        ...createStepCardStyle(stepThemes.step4),
      },
      blocks: [
        {
          type: "chips",
          items: ["04  /  THE SECRET FORMULA"],
          chipStyle: createStepHeadingChipStyle(stepThemes.step4),
        },
        {
          type: "heading",
          text: "FOLLOW THE 1:2 RULE.",
          style: {
            fontSize: 68,
            lineHeight: 1.02,
            fontWeight: 950,
            color: "#f8fafc",
            letterSpacing: "-0.06em",
          },
        },
        {
          type: "paragraph",
          text: "For every 1 hour of learning, spend 2 hours building.",
          style: {
            fontSize: 29,
            lineHeight: 1.4,
            fontWeight: 650,
            color: "#cbd5e1",
          },
        },
        {
          type: "image",
          src: "/code5.jpeg",
          alt: "Developer coding and learning at workstation",
          style: {
            width: "100%",
            height: 230,
            objectFit: "cover",
            borderRadius: 22,
          },
        },
        {
          type: "group",
          layout: "row",
          style: {
            width: "100%",
            gap: 16,
            alignItems: "stretch",
          },
          blocks: [
            {
              type: "group",
              layout: "column",
              style: {
                width: "50%",
                padding: "26px 14px",
                borderRadius: 22,
                background: "rgba(168,85,247,0.12)",
                border: `1px solid ${stepThemes.step4.accentBorder}`,
                alignItems: "center",
                gap: 12,
              },
              blocks: [
                {
                  type: "heading",
                  text: "01 HR",
                  style: {
                    fontSize: 55,
                    fontWeight: 950,
                    color: stepThemes.step4.accent,
                  },
                },
                {
                  type: "heading",
                  text: "LEARN",
                  style: {
                    fontSize: 27,
                    fontWeight: 900,
                    color: "#f8fafc",
                  },
                },
                {
                  type: "paragraph",
                  text: "Understand concepts",
                  style: {
                    fontSize: 19,
                    color: "#cbd5e1",
                    textAlign: "center",
                  },
                },
              ],
            },
            {
              type: "group",
              layout: "column",
              style: {
                width: "50%",
                padding: "26px 14px",
                borderRadius: 22,
                background: stepThemes.step4.accentBackground,
                border: `1px solid ${stepThemes.step4.accentBorder}`,
                alignItems: "center",
                gap: 12,
              },
              blocks: [
                {
                  type: "heading",
                  text: "02 HRS",
                  style: {
                    fontSize: 55,
                    fontWeight: 950,
                    color: stepThemes.step4.accent,
                  },
                },
                {
                  type: "heading",
                  text: "BUILD",
                  style: {
                    fontSize: 27,
                    fontWeight: 900,
                    color: "#f8fafc",
                  },
                },
                {
                  type: "paragraph",
                  text: "Apply what you learn",
                  style: {
                    fontSize: 19,
                    color: "#cbd5e1",
                    textAlign: "center",
                  },
                },
              ],
            },
          ],
        },
        {
          type: "paragraph",
          text: "YOUR REAL PROGRESS HAPPENS WHEN YOU APPLY WHAT YOU LEARN.",
          style: {
            fontSize: 21,
            lineHeight: 1.35,
            fontWeight: 900,
            color: stepThemes.step4.accent,
          },
        },
      ],
    },
    {
      id: "step5",
      type: "step",
      enabled: true,
      startSeconds: 5,
      endSeconds: 6,
      animationBudget: 160,
      trackerLabel: "MASTER THE BASICS",
      style: {
        left: 72,
        right: 72,
        top: "50%",
        transform: "translateY(-50%)",
        padding: "32px 32px",
        gap: 23,
        alignItems: "center",
        textAlign: "center",
        ...createStepCardStyle(stepThemes.step5),
      },
      blocks: [
        {
          type: "chips",
          items: ["05  /  DON'T FORGET THE BASICS"],
          chipStyle: createStepHeadingChipStyle(stepThemes.step5),
        },
        {
          type: "heading",
          text: "Your projects will get bigger. Your fundamentals must get stronger.",
          style: {
            fontSize: 37,
            lineHeight: 1.15,
            fontWeight: 850,
            color: "#f8fafc",
            letterSpacing: "-0.035em",
          },
        },
        {
          type: "image",
          src: "/code6.jpeg",
          alt: "Complex software development environment",
          style: {
            width: "100%",
            height: 250,
            objectFit: "cover",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "NEVER STOP MASTERING:",
          style: {
            fontSize: 21,
            fontWeight: 900,
            color: stepThemes.step5.accent,
            letterSpacing: "0.07em",
          },
        },
        {
          type: "bullets",
          items: [
            "Data Structures & Algorithms",
            "Programming Fundamentals",
            "Debugging & Problem Solving",
            "Clean Code & Design Patterns",
            "Time & Space Complexity",
          ],
          marker: "check",
          style: {
            fontSize: 25,
            lineHeight: 1.3,
            fontWeight: 700,
            color: "#e2e8f0",
          },
          itemStyle: {
            minHeight: 58,
            gap: 14,
            borderBottom: `1px solid ${stepThemes.step5.accentBorder}`,
          },
          markerStyle: {
            color: stepThemes.step5.accent,
            width: 20,
            height: 20,
          },
        },
        {
          type: "paragraph",
          text: "STRONG FUNDAMENTALS. STRONGER DEVELOPERS.",
          style: {
            fontSize: 21,
            fontWeight: 900,
            color: stepThemes.step5.accent,
            marginTop: 8,
          },
        },
      ],
    },
    {
      id: "step6",
      type: "step",
      enabled: true,
      startSeconds: 6,
      endSeconds: 7,
      animationBudget: 160,
      trackerLabel: "THINK LIKE A DEVELOPER",
      style: {
        left: 72,
        right: 72,
        top: "50%",
        transform: "translateY(-50%)",
        padding: "32px 32px",
        gap: 23,
        alignItems: "center",
        textAlign: "center",
        ...createStepCardStyle(stepThemes.step6),
      },
      blocks: [
        {
          type: "chips",
          items: ["06  /  THE DIFFERENCE MAKER"],
          chipStyle: createStepHeadingChipStyle(stepThemes.step6),
        },
        {
          type: "heading",
          text: "GET COMFORTABLE BEING STUCK.",
          style: {
            fontSize: 69,
            lineHeight: 1.02,
            fontWeight: 950,
            color: "#f8fafc",
            letterSpacing: "-0.06em",
          },
        },
        {
          type: "image",
          src: "/code6.jpeg",
          alt: "Developer debugging a complex programming problem",
          style: {
            width: "100%",
            height: 280,
            objectFit: "cover",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "Real developers don't know everything. They know how to figure things out.",
          style: {
            fontSize: 27,
            lineHeight: 1.4,
            color: "#cbd5e1",
            fontWeight: 650,
          },
        },
        {
          type: "bullets",
          items: [
            "Read documentation",
            "Debug unfamiliar code",
            "Break big problems into smaller ones",
            "Find solutions independently",
          ],
          marker: "dot",
          style: {
            fontSize: 25,
            lineHeight: 1.35,
            fontWeight: 700,
            color: "#e2e8f0",
          },
          itemStyle: {
            minHeight: 58,
            gap: 12,
          },
          markerStyle: {
            background: stepThemes.step6.accent,
            width: 10,
            height: 10,
            boxShadow: "0 0 10px rgba(251,113,133,0.5)",
          },
        },
        {
          type: "paragraph",
          text: "DON'T MEMORIZE CODE. LEARN TO SOLVE PROBLEMS.",
          style: {
            fontSize: 21,
            fontWeight: 900,
            color: stepThemes.step6.accent,
            marginTop: 10,
          },
        },
      ],
    },
    {
      id: "outro",
      type: "outro",
      enabled: true,
      startSeconds: 7,
      endSeconds: 8,
      animationBudget: 180,
      trackerLabel: "YOUR NEXT MOVE",
      style: {
        left: 72,
        right: 72,
        top: "50%",
        transform: "translateY(-50%)",
        padding: "32px 32px",
        gap: 24,
        alignItems: "center",
        textAlign: "center",
      },
      blocks: [
        {
          type: "chips",
          items: ["YOUR NEXT LEVEL STARTS HERE"],
          chipStyle: {
            background: "rgba(14,165,233,0.14)",
            border: "1px solid rgba(103,232,249,0.35)",
            color: "#67e8f9",
            fontSize: 18,
            fontWeight: 850,
            padding: "13px 20px",
            borderRadius: 30,
          },
        },
        {
          type: "heading",
          text: "READY TO BECOME DANGEROUSLY GOOD?",
          style: {
            fontSize: 72,
            lineHeight: 1.02,
            fontWeight: 950,
            color: "#f8fafc",
            letterSpacing: "-0.06em",
          },
        },
        {
          type: "image",
          src: "//outro.png",
          alt: "Professional software developer workstation",
          style: {
            width: "100%",
            height: 280,
            objectFit: "cover",
            borderRadius: 22,
          },
        },
        {
          type: "paragraph",
          text: "You don't need another 100-hour course. You need a roadmap and consistent execution.",
          style: {
            fontSize: 27,
            lineHeight: 1.4,
            fontWeight: 650,
            color: "#cbd5e1",
          },
        },
        {
          type: "group",
          layout: "column",
          style: {
            width: "100%",
            padding: "27px 24px",
            borderRadius: 24,
            background:
              "linear-gradient(135deg,rgba(14,165,233,0.2),rgba(99,102,241,0.2))",
            border: "1px solid rgba(103,232,249,0.4)",
            gap: 15,
            alignItems: "center",
          },
          blocks: [
            {
              type: "heading",
              text: 'COMMENT "ROADMAP"',
              style: {
                fontSize: 39,
                fontWeight: 950,
                color: "#67e8f9",
                letterSpacing: "-0.03em",
              },
            },
            {
              type: "paragraph",
              text: "I'll send you the complete coding roadmap.",
              style: {
                fontSize: 25,
                lineHeight: 1.35,
                color: "#f8fafc",
              },
            },
          ],
        },
        {
          type: "paragraph",
          text: "SAVE THIS POST. START BUILDING TODAY.",
          style: {
            fontSize: 21,
            fontWeight: 900,
            color: "#a5b4fc",
            letterSpacing: "0.04em",
          },
        },
        {
          type: "paragraph",
          text: "FOLLOW @HARRYCODECRAFT FOR MORE.",
          style: {
            fontSize: 18,
            fontWeight: 800,
            color: "#94a3b8",
          },
        },
      ],
    },
  ],
} satisfies TemplateOverlayConfig;
