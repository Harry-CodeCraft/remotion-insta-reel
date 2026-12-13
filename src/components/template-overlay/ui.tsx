import React from "react";
import { interpolate } from "remotion";
import type {
  TemplateOverlayFrameScene,
  TemplateOverlayStyle,
} from "../../data/templateOverlayConfig";
import { ContentBlocks, hasRenderableContent } from "./ContentBlocks";

const CARD_STYLE: TemplateOverlayStyle = {
  position: "absolute",
  left: 72,
  right: 72,
  top: "50%",
  transform: "translateY(-50%)",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: 14,
  padding: "34px 38px",
  border: "1px solid rgba(125,211,252,0.34)",
  borderRadius: 22,
  background:
    "linear-gradient(145deg, rgba(11,21,38,0.82), rgba(7,12,25,0.88))",
  boxShadow:
    "0 18px 44px rgba(2,6,23,0.28), inset 0 1px 0 rgba(255,255,255,0.09)",
  backdropFilter: "blur(18px) saturate(1.12)",
  WebkitBackdropFilter: "blur(18px) saturate(1.12)",
  color: "#f8fafc",
};

const CANVAS_STYLE: TemplateOverlayStyle = {
  position: "absolute",
  inset: 0,
  display: "flex",
  flexDirection: "column",
  color: "#f8fafc",
};

export const TemplateScene: React.FC<{
  scene: TemplateOverlayFrameScene;
  fontFamily?: string;
}> = ({ scene, fontFamily }) => {
  const blocks = scene.blocks ?? [];
  if (!blocks.some(hasRenderableContent)) return null;

  const baseStyle = scene.card === false ? CANVAS_STYLE : CARD_STYLE;
  const style: TemplateOverlayStyle = {
    ...baseStyle,
    fontFamily,
    ...scene.style,
  };

  return (
    <div style={style}>
      <ContentBlocks blocks={blocks} />
    </div>
  );
};

export const getSceneFadeOpacity = (
  frame: number,
  duration: number,
  fadeFrames: number,
) => {
  const safeFadeFrames = Math.min(fadeFrames, Math.floor(duration / 4));
  if (safeFadeFrames <= 0) return 1;
  const fadeIn = interpolate(frame, [0, safeFadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [duration - safeFadeFrames, duration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  return Math.min(fadeIn, fadeOut);
};
