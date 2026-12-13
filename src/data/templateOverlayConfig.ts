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

export const templateOverlayConfig = {
  fps: 30,
  premountFrames: 20,
  fadeFrames: 4,
  videoSrc: "reels/fde.MP4",
  fontFamily:
    'Inter, "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  tracker: {
    enabled: true,
    top: 255,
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
      id: "step2",
      type: "step",
      enabled: true,
      startSeconds: 3,
      endSeconds: 5,
      animationBudget: 160,
      trackerLabel: "DSA FUNDAMENTALS",
      style: {
        left: 72,
        right: 72,
        top: 270,
        transform: "none",
        padding: "28px 34px 26px",
        gap: 8,
      },
      blocks: [
        {
          type: "group",
          layout: "row",
          style: {
            alignItems: "center",
            gap: 16,
            paddingBottom: 19,
            marginBottom: 8,
            borderBottom: "1px solid rgba(125, 211, 252, 0.22)",
          },
          blocks: [
            {
              type: "chips",
              items: ["01"],
              chipStyle: {
                width: 48,
                height: 48,
                padding: 0,
                borderRadius: 15,
                background: "linear-gradient(145deg, #0ea5e9, #6366f1)",
                color: "#f8fafc",
                fontSize: 18,
                fontWeight: 900,
              },
            },
            {
              type: "heading",
              text: "MASTER THE FUNDAMENTALS",
              style: {
                fontSize: 36,
                lineHeight: 1.1,
                fontWeight: 850,
                letterSpacing: "-0.035em",
              },
            },
          ],
        },
        {
          type: "bullets",
          items: [
            "Time & Space Complexity (Big O)",
            "Arrays & Strings",
            "HashMaps & Sets",
            "Recursion",
          ],
          marker: "dot",
          style: {
            color: "#e2e8f0",
            fontSize: 30,
            lineHeight: 1.25,
            fontWeight: 650,
          },
          itemStyle: {
            minHeight: 65,
            gap: 15,
            borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
          },
          markerStyle: {
            width: 9,
            height: 9,
            background: "#67e8f9",
            boxShadow: "0 0 11px rgba(103, 232, 249, 0.75)",
          },
        },
        {
          type: "paragraph",
          text: "GOAL: Understand how data structures work and analyze your solutions.",
          style: {
            marginTop: 22,
            color: "#67e8f9",
            fontSize: 21,
            lineHeight: 1.4,
            fontWeight: 750,
          },
        },
      ],
    },
    {
      id: "step3",
      type: "step",
      enabled: true,
      startSeconds: 5,
      endSeconds: 5.5,
      animationBudget: 180,
      trackerLabel: "CORE DSA PATTERNS",
      style: {
        left: 72,
        right: 72,
        top: 185,
        transform: "none",
        padding: "28px 34px 26px",
        gap: 8,
      },
      blocks: [
        {
          type: "group",
          layout: "row",
          style: {
            alignItems: "center",
            gap: 16,
            paddingBottom: 19,
            marginBottom: 8,
            borderBottom: "1px solid rgba(251, 191, 36, 0.22)",
          },
          blocks: [
            {
              type: "chips",
              items: ["02"],
              chipStyle: {
                width: 48,
                height: 48,
                padding: 0,
                borderRadius: 15,
                background: "linear-gradient(145deg, #f59e0b, #ea580c)",
                color: "#fff7ed",
                fontSize: 18,
                fontWeight: 900,
              },
            },
            {
              type: "heading",
              text: "MASTER THESE 13 PATTERNS",
              style: {
                fontSize: 35,
                lineHeight: 1.1,
                fontWeight: 850,
                letterSpacing: "-0.035em",
              },
            },
          ],
        },
        {
          type: "bullets",
          items: [
            "Two Pointers",
            "Sliding Window",
            "Prefix Sum + HashMap",
            "Binary Search",
            "Fast & Slow Pointers",
            "Intervals",
            "Monotonic Stack",
            "BFS & DFS",
            "Topological Sort",
            "Heap / Top K",
            "Backtracking",
            "Union Find",
            "Dynamic Programming",
          ],
          marker: "dot",
          style: {
            color: "#e2e8f0",
            fontSize: 24,
            lineHeight: 1.2,
            fontWeight: 650,
          },
          itemStyle: {
            minHeight: 43,
            gap: 12,
            borderBottom: "1px solid rgba(148, 163, 184, 0.10)",
          },
          markerStyle: {
            width: 8,
            height: 8,
            background: "#fbbf24",
            boxShadow: "0 0 10px rgba(251, 191, 36, 0.7)",
          },
        },
        {
          type: "paragraph",
          text: "GOAL: Recognize patterns instead of memorizing solutions.",
          style: {
            marginTop: 17,
            color: "#fbbf24",
            fontSize: 21,
            lineHeight: 1.35,
            fontWeight: 750,
          },
        },
      ],
    },
    {
      id: "step4",
      type: "step",
      enabled: true,
      startSeconds: 5.5,
      endSeconds: 6,
      animationBudget: 160,
      trackerLabel: "ADVANCED DSA",
      style: {
        left: 72,
        right: 72,
        top: 245,
        transform: "none",
        padding: "28px 34px 26px",
        gap: 8,
      },
      blocks: [
        {
          type: "group",
          layout: "row",
          style: {
            alignItems: "center",
            gap: 16,
            paddingBottom: 19,
            marginBottom: 8,
            borderBottom: "1px solid rgba(45, 212, 191, 0.22)",
          },
          blocks: [
            {
              type: "chips",
              items: ["03"],
              chipStyle: {
                width: 48,
                height: 48,
                padding: 0,
                borderRadius: 15,
                background: "linear-gradient(145deg, #0d9488, #0891b2)",
                color: "#ecfeff",
                fontSize: 18,
                fontWeight: 900,
              },
            },
            {
              type: "heading",
              text: "LEVEL UP YOUR DSA",
              style: {
                fontSize: 36,
                lineHeight: 1.1,
                fontWeight: 850,
                letterSpacing: "-0.035em",
              },
            },
          ],
        },
        {
          type: "bullets",
          items: [
            "Trees & Binary Search Trees",
            "Heaps & Priority Queues",
            "Graphs & Traversal",
            "Greedy Algorithms",
            "Backtracking",
          ],
          marker: "dot",
          style: {
            color: "#e2e8f0",
            fontSize: 29,
            lineHeight: 1.25,
            fontWeight: 650,
          },
          itemStyle: {
            minHeight: 61,
            gap: 15,
            borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
          },
          markerStyle: {
            width: 9,
            height: 9,
            background: "#5eead4",
            boxShadow: "0 0 11px rgba(94, 234, 212, 0.75)",
          },
        },
        {
          type: "paragraph",
          text: "GOAL: Solve unfamiliar problems and choose the right data structure.",
          style: {
            marginTop: 22,
            color: "#5eead4",
            fontSize: 21,
            lineHeight: 1.4,
            fontWeight: 750,
          },
        },
      ],
    },
    {
      id: "step5",
      type: "step",
      enabled: true,
      startSeconds: 6,
      endSeconds: 6.2,
      animationBudget: 180,
      trackerLabel: "12-WEEK DSA ROADMAP",
      style: {
        left: 72,
        right: 72,
        top: 205,
        transform: "none",
        padding: "28px 34px 26px",
        gap: 12,
      },
      blocks: [
        {
          type: "group",
          layout: "row",
          style: {
            alignItems: "center",
            gap: 16,
            paddingBottom: 19,
            marginBottom: 8,
            borderBottom: "1px solid rgba(167, 139, 250, 0.22)",
          },
          blocks: [
            {
              type: "chips",
              items: ["04"],
              chipStyle: {
                width: 48,
                height: 48,
                padding: 0,
                borderRadius: 15,
                background: "linear-gradient(145deg, #8b5cf6, #6366f1)",
                color: "#f5f3ff",
                fontSize: 18,
                fontWeight: 900,
              },
            },
            {
              type: "heading",
              text: "YOUR 12-WEEK ROADMAP",
              style: {
                fontSize: 35,
                lineHeight: 1.1,
                fontWeight: 850,
                letterSpacing: "-0.035em",
              },
            },
          ],
        },
        {
          type: "group",
          layout: "column",
          style: {
            gap: 8,
            padding: "13px 17px",
            borderRadius: 13,
            background: "rgba(14, 165, 233, 0.10)",
            border: "1px solid rgba(56, 189, 248, 0.25)",
          },
          blocks: [
            {
              type: "subheading",
              text: "WEEKS 1–3  /  BUILD THE BASE",
              style: {
                color: "#67e8f9",
                fontSize: 24,
                fontWeight: 850,
              },
            },
            {
              type: "paragraph",
              text: "Complexity, Recursion, Arrays, Strings, HashMaps",
              style: {
                color: "#e2e8f0",
                fontSize: 20,
                fontWeight: 600,
              },
            },
          ],
        },
        {
          type: "group",
          layout: "column",
          style: {
            gap: 8,
            padding: "13px 17px",
            borderRadius: 13,
            background: "rgba(245, 158, 11, 0.09)",
            border: "1px solid rgba(251, 191, 36, 0.25)",
          },
          blocks: [
            {
              type: "subheading",
              text: "WEEKS 4–7  /  THINK IN PATTERNS",
              style: {
                color: "#fbbf24",
                fontSize: 24,
                fontWeight: 850,
              },
            },
            {
              type: "paragraph",
              text: "Master the 13 core DSA patterns",
              style: {
                color: "#e2e8f0",
                fontSize: 20,
                fontWeight: 600,
              },
            },
          ],
        },
        {
          type: "group",
          layout: "column",
          style: {
            gap: 8,
            padding: "13px 17px",
            borderRadius: 13,
            background: "rgba(20, 184, 166, 0.09)",
            border: "1px solid rgba(45, 212, 191, 0.25)",
          },
          blocks: [
            {
              type: "subheading",
              text: "WEEKS 8–10  /  LEVEL UP",
              style: {
                color: "#5eead4",
                fontSize: 24,
                fontWeight: 850,
              },
            },
            {
              type: "paragraph",
              text: "Trees, Graphs, Heaps, Greedy, Backtracking",
              style: {
                color: "#e2e8f0",
                fontSize: 20,
                fontWeight: 600,
              },
            },
          ],
        },
        {
          type: "group",
          layout: "column",
          style: {
            gap: 8,
            padding: "13px 17px",
            borderRadius: 13,
            background: "rgba(139, 92, 246, 0.10)",
            border: "1px solid rgba(167, 139, 250, 0.25)",
          },
          blocks: [
            {
              type: "subheading",
              text: "WEEKS 11–12  /  INTERVIEW READY",
              style: {
                color: "#c4b5fd",
                fontSize: 24,
                fontWeight: 850,
              },
            },
            {
              type: "paragraph",
              text: "Mock interviews, coding rounds, communication & revision",
              style: {
                color: "#e2e8f0",
                fontSize: 20,
                fontWeight: 600,
              },
            },
          ],
        },
      ],
    },
    {
      id: "outro",
      type: "outro",
      enabled: true,
      startSeconds: 6.8,
      endSeconds: 7,
      animationBudget: 150,
      style: {
        left: 72,
        right: 72,
        top: "50%",
        transform: "translateY(-50%)",
        padding: "38px 46px",
        textAlign: "center",
        gap: 12,
      },
      blocks: [
        {
          type: "group",
          layout: "row",
          style: {
            justifyContent: "center",
            gap: 17,
            marginTop: 6,
            fontSize: 30,
            lineHeight: 1,
            fontWeight: 950,
          },
          blocks: [
            {
              type: "heading",
              text: "BUILD.",
              style: {
                color: "#67e8f9",
                fontSize: 30,
              },
            },
            {
              type: "heading",
              text: "DEPLOY.",
              style: {
                color: "#a78bfa",
                fontSize: 30,
              },
            },
            {
              type: "heading",
              text: "SOLVE.",
              style: {
                color: "#f8fafc",
                fontSize: 30,
              },
            },
          ],
        },
        {
          type: "divider",
          style: {
            height: 1,
            margin: "8px 0",
            background: "rgba(125, 211, 252, 0.2)",
          },
        },
        {
          type: "subheading",
          text: "YOUR NEXT MOVE",
          style: {
            color: "#c4b5fd",
            fontSize: 14,
            fontWeight: 850,
            letterSpacing: "0.2em",
          },
        },
        {
          type: "heading",
          text: "Want the complete",
          style: {
            fontSize: 36,
            lineHeight: 1.12,
            fontWeight: 900,
            letterSpacing: "-0.045em",
          },
        },
        {
          type: "heading",
          text: "FDE roadmap?",
          style: {
            color: "#a5f3fc",
            fontSize: 36,
            lineHeight: 1.12,
            fontWeight: 900,
            letterSpacing: "-0.045em",
          },
        },
        {
          type: "paragraph",
          text: "Comment below and get the full roadmap sent directly to your DM.",
          style: {
            maxWidth: 690,
            margin: "0 auto",
            color: "#cbd5e1",
            fontSize: 19,
            lineHeight: 1.4,
            fontWeight: 550,
          },
        },
        {
          type: "chips",
          items: ['COMMENT "FDE"'],
          chipStyle: {
            width: "fit-content",
            margin: "6px auto 0",
            padding: "12px 26px",
            borderRadius: 16,
            border: "1px solid rgba(103, 232, 249, 0.42)",
            background:
              "linear-gradient(100deg, rgba(8,145,178,0.3), rgba(109,40,217,0.28))",
            boxShadow: "0 0 28px rgba(34, 211, 238, 0.16)",
            color: "#f8fafc",
            fontSize: 23,
            fontWeight: 900,
            letterSpacing: "0.08em",
          },
        },
        {
          type: "paragraph",
          text: "BUILD YOUR FUTURE IN THE FIELD.",
          style: {
            color: "#94a3b8",
            fontSize: 13,
            fontWeight: 650,
            letterSpacing: "0.04em",
          },
        },
      ],
    },
  ],
} satisfies TemplateOverlayConfig;
