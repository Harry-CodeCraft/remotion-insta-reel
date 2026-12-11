import React from "react";
import { interpolate } from "remotion";
import {
  ConceptChip,
  GlassCard,
  ROADMAP_FONT,
  useSceneFrame,
} from "./ui";

const codeStyle: React.CSSProperties = {
  margin: 0,
  color: "#dbeafe",
  fontFamily: '"SFMono-Regular", Consolas, "Liberation Mono", monospace',
  fontSize: 21,
  lineHeight: 1.42,
  whiteSpace: "pre-wrap",
};

export const PythonCodeEditor: React.FC = () => {
  const frame = useSceneFrame();
  const source = [
    'name = "Developer"',
    "",
    "for i in range(3):",
    '    print("Learning Python", i)',
  ].join("\n");
  const typed = source.slice(0, Math.min(source.length, Math.floor(frame * 1.7)));
  const outputVisible = interpolate(frame, [76, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <GlassCard
        delay={8}
        style={{
          left: 72,
          top: 164,
          width: 936,
          minHeight: 272,
          padding: "21px 24px 18px",
          fontFamily: ROADMAP_FONT,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            {["#fb7185", "#fbbf24", "#34d399"].map((color) => (
              <span
                key={color}
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: color,
                }}
              />
            ))}
            <span
              style={{
                marginLeft: 8,
                color: "#cbd5e1",
                fontSize: 16,
                fontWeight: 650,
              }}
            >
              learning.py
            </span>
          </div>
          <span style={{ color: "#93c5fd", fontSize: 15, fontWeight: 700 }}>
            PYTHON 3
          </span>
        </div>
        <pre style={codeStyle}>
          <span style={{ color: "#64748b" }}>1  </span>
          <span style={{ color: "#7dd3fc" }}>{typed.split("\n")[0] ?? ""}</span>
          {"\n"}
          <span style={{ color: "#64748b" }}>2  </span>
          {typed.split("\n")[1] ?? ""}
          {"\n"}
          <span style={{ color: "#64748b" }}>3  </span>
          <span style={{ color: "#c4b5fd" }}>
            {typed.split("\n")[2] ?? ""}
          </span>
          {"\n"}
          <span style={{ color: "#64748b" }}>4  </span>
          <span style={{ color: "#fcd34d" }}>
            {typed.split("\n")[3] ?? ""}
          </span>
          {frame < 55 ? (
            <span
              style={{
                display: "inline-block",
                width: 2,
                height: 20,
                marginLeft: 2,
                verticalAlign: "middle",
                background: "#60a5fa",
                opacity: frame % 20 < 12 ? 1 : 0,
              }}
            />
          ) : null}
        </pre>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginTop: 13,
            paddingTop: 12,
            borderTop: "1px solid rgba(148,163,184,0.18)",
            color: "#cbd5e1",
            fontFamily: '"SFMono-Regular", Consolas, monospace',
            fontSize: 15,
            opacity: outputVisible,
          }}
        >
          <span style={{ color: "#34d399" }}>▶</span>
          <span style={{ color: "#94a3b8" }}>Learning Python</span>
          <span style={{ color: "#e2e8f0" }}>0&nbsp; 1&nbsp; 2</span>
          <span style={{ marginLeft: "auto", color: "#64748b" }}>TERMINAL</span>
        </div>
      </GlassCard>
      <PythonConceptChips />
    </>
  );
};

export const PythonConceptChips: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 455,
      left: 80,
      right: 80,
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: 9,
    }}
  >
    {[
      "Variables",
      "Data Types",
      "Loops",
      "Functions",
      "Lists",
      "Dictionaries",
      "OOP",
    ].map((concept, index) => (
      <ConceptChip
        key={concept}
        label={concept}
        delay={105 + index * 10}
        accent="#7dd3fc"
      />
    ))}
  </div>
);

const ActionChip: React.FC<{ label: string; delay: number }> = ({
  label,
  delay,
}) => (
  <ConceptChip label={label} delay={delay} accent="#c4b5fd" />
);

export const AICodingPanel: React.FC = () => {
  const frame = useSceneFrame();
  const errorProgress = interpolate(frame, [116, 146], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const successProgress = interpolate(frame, [122, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <GlassCard
        delay={7}
        style={{
          left: 72,
          top: 164,
          width: 586,
          height: 286,
          padding: "22px 24px",
          fontFamily: ROADMAP_FONT,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#cbd5e1",
            fontSize: 15,
            fontWeight: 700,
            marginBottom: 18,
          }}
        >
          <span>factorial.py</span>
          <span style={{ color: "#93c5fd" }}>PYTHON</span>
        </div>
        <div
          style={{
            padding: "13px 15px",
            borderRadius: 12,
            border: "1px solid rgba(96,165,250,0.34)",
            background: "rgba(30,64,175,0.2)",
            fontFamily: '"SFMono-Regular", Consolas, monospace',
            fontSize: 19,
            lineHeight: 1.65,
            color: "#e2e8f0",
          }}
        >
          <div style={{ color: "#94a3b8" }}>def greet(name):</div>
          <div style={{ color: frame >= 70 ? "#7dd3fc" : "#cbd5e1" }}>
            &nbsp;&nbsp;{frame >= 70 ? "return" : "greeting ="}{" "}
            f&quot;Hello, {"{name}"}!&quot;
          </div>
        </div>
        <div
          style={{
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 15,
            fontWeight: 700,
            color: "#fecaca",
            opacity: errorProgress,
          }}
        >
          <span>●</span>
          <span>ERROR · missing return value</span>
        </div>
        <div
          style={{
            position: "absolute",
            left: 24,
            bottom: 20,
            display: "flex",
            gap: 9,
            alignItems: "center",
            color: "#bbf7d0",
            fontSize: 15,
            fontWeight: 700,
            opacity: successProgress,
          }}
        >
          <span>✓</span>
          <span>TEST PASSED&nbsp; · &nbsp;Hello, Alex!</span>
        </div>
      </GlassCard>

      <GlassCard
        delay={30}
        style={{
          left: 678,
          top: 164,
          width: 330,
          minHeight: 286,
          padding: "22px 21px",
          fontFamily: ROADMAP_FONT,
          borderColor: "rgba(167,139,250,0.34)",
          background:
            "linear-gradient(145deg, rgba(30,20,55,0.9), rgba(12,13,28,0.92))",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "#ddd6fe",
            fontSize: 17,
            fontWeight: 750,
            marginBottom: 16,
          }}
        >
          <span style={{ color: "#a78bfa", fontSize: 21 }}>✦</span>
          AI CODING ASSISTANT
        </div>
        <div
          style={{
            padding: 14,
            borderRadius: 13,
            background: "rgba(139,92,246,0.13)",
            border: "1px solid rgba(196,181,253,0.16)",
            color: "#e2e8f0",
            fontSize: 18,
            lineHeight: 1.42,
          }}
        >
          <div
            style={{
              color: "#c4b5fd",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.1em",
              marginBottom: 7,
            }}
          >
            EXPLANATION
          </div>
          Returns a greeting using the provided name.
        </div>
        <div
          style={{
            marginTop: 14,
            color: "#a5b4fc",
            fontSize: 15,
            fontWeight: 650,
          }}
        >
          Ask • Review • Learn
        </div>
      </GlassCard>

      <div
        style={{
          position: "absolute",
          top: 470,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
          gap: 12,
          fontFamily: ROADMAP_FONT,
        }}
      >
        <ActionChip label="EXPLAIN CODE" delay={65} />
        <ActionChip label="DEBUG ERRORS" delay={83} />
        <ActionChip label="IMPROVE CODE" delay={101} />
      </div>
    </>
  );
};
