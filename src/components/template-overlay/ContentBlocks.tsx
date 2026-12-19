import React from "react";
import {
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useVideoConfig,
} from "remotion";
import type {
  TemplateOverlayBlock,
  TemplateOverlayStyle,
} from "../../data/templateOverlayConfig";
import {
  useTemplateSceneAnimationsEnabled,
  useTemplateSceneFrame,
} from "./SceneAnimation";

const hasDisplayText = (value?: string) =>
  typeof value === "string" && value.trim().length > 0;

export const hasRenderableContent = (block: TemplateOverlayBlock): boolean => {
  switch (block.type) {
    case "heading":
    case "subheading":
    case "paragraph":
      return hasDisplayText(block.text);
    case "image":
    case "video":
      return hasDisplayText(block.src);
    case "bullets":
    case "chips":
      return (block.items ?? []).some(hasDisplayText);
    case "divider":
      return true;
    case "group":
      return (block.blocks ?? []).some(hasRenderableContent);
  }
};

const resolveImageSrc = (src: string) =>
  /^(https?:|file:|data:)/.test(src) ? src : staticFile(src);

const getAnimatedStyle = (
  style: TemplateOverlayStyle | undefined,
  progress: number,
): React.CSSProperties => ({
  ...style,
  opacity: progress,
  transform: `translateY(${interpolate(progress, [0, 1], [10, 0])}px) ${style?.transform ?? ""}`,
});

const ContentBlock: React.FC<{
  block: TemplateOverlayBlock;
  index: number;
}> = ({ block, index }) => {
  const frame = useTemplateSceneFrame();
  const { fps } = useVideoConfig();
  const animate = useTemplateSceneAnimationsEnabled();
  const progress = animate
    ? spring({
        frame: Math.max(0, frame - (block.delayFrames ?? index * 6)),
        fps,
        config: { damping: 17, stiffness: 125, mass: 0.72 },
      })
    : 1;
  if (!hasRenderableContent(block)) return null;

  if (
    block.type === "heading" ||
    block.type === "subheading" ||
    block.type === "paragraph"
  ) {
    const defaults: React.CSSProperties =
      block.type === "heading"
        ? {
            color: "#f8fafc",
            fontSize: 44,
            lineHeight: 1.1,
            fontWeight: 850,
          }
        : block.type === "subheading"
          ? {
              color: "#67e8f9",
              fontSize: 24,
              lineHeight: 1.2,
              fontWeight: 750,
            }
          : {
              color: "#cbd5e1",
              fontSize: 22,
              lineHeight: 1.4,
              fontWeight: 500,
            };

    return (
      <div style={getAnimatedStyle(undefined, progress)}>
        <div
          style={{
            ...defaults,
            whiteSpace: "pre-wrap",
            ...block.style,
          }}
        >
          {block.text}
        </div>
      </div>
    );
  }

  if (block.type === "image") {
    const imageStyle = block.style ?? {};
    const imageLayoutStyle: TemplateOverlayStyle = {
      width: imageStyle.width,
      flex: imageStyle.flex,
      flexBasis: imageStyle.flexBasis,
      flexGrow: imageStyle.flexGrow,
      flexShrink: imageStyle.flexShrink,
      minWidth: imageStyle.minWidth,
      maxWidth: imageStyle.maxWidth,
      alignSelf: imageStyle.alignSelf,
    };

    return (
      <div style={getAnimatedStyle(imageLayoutStyle, progress)}>
        <Img
          src={resolveImageSrc(block.src ?? "")}
          alt={block.alt}
          style={{
            display: "block",
            maxWidth: "100%",
            height: "auto",
            objectFit: "cover",
            ...block.style,
            width: "100%",
          }}
        />
      </div>
    );
  }

  if (block.type === "video") {
    const videoStyle = block.style ?? {};
    const startFrom =
      block.startSeconds !== undefined
        ? Math.round(block.startSeconds * fps)
        : block.startFrom;
    const endAt =
      block.endSeconds !== undefined
        ? Math.round(block.endSeconds * fps)
        : block.endAt;
    const videoLayoutStyle: TemplateOverlayStyle = {
      width: videoStyle.width,
      flex: videoStyle.flex,
      flexBasis: videoStyle.flexBasis,
      flexGrow: videoStyle.flexGrow,
      flexShrink: videoStyle.flexShrink,
      minWidth: videoStyle.minWidth,
      maxWidth: videoStyle.maxWidth,
      alignSelf: videoStyle.alignSelf,
    };

    return (
      <div style={getAnimatedStyle(videoLayoutStyle, progress)}>
        <OffthreadVideo
          src={resolveImageSrc(block.src ?? "")}
          muted={block.muted ?? true}
          volume={block.volume}
          playbackRate={block.playbackRate}
          startFrom={startFrom}
          endAt={endAt}
          pauseWhenBuffering
          style={{
            display: "block",
            maxWidth: "100%",
            height: "auto",
            objectFit: "cover",
            ...videoStyle,
            width: "100%",
          }}
        />
      </div>
    );
  }

  if (block.type === "bullets") {
    const items = (block.items ?? []).filter(hasDisplayText);
    const marker = block.marker ?? "dot";

    return (
      <div style={getAnimatedStyle(block.style, progress)}>
        {items.map((item, itemIndex) => {
          const itemProgress = animate
            ? spring({
                frame: Math.max(
                  0,
                  frame - (block.delayFrames ?? index * 6) - itemIndex * 5,
                ),
                fps,
                config: { damping: 17, stiffness: 125, mass: 0.72 },
              })
            : 1;
          const markerContent =
            marker === "check"
              ? "✓"
              : marker === "number"
                ? `${itemIndex + 1}.`
                : null;

          return (
            <div
              key={`${item}-${itemIndex}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: itemProgress,
                transform: `translateY(${interpolate(itemProgress, [0, 1], [8, 0])}px)`,
                borderBottom:
                  itemIndex < items.length - 1
                    ? "1px solid rgba(148,163,184,0.12)"
                    : undefined,
                ...block.itemStyle,
              }}
            >
              {marker === "dot" ? (
                <span
                  style={{
                    width: 9,
                    height: 9,
                    flexShrink: 0,
                    borderRadius: "50%",
                    background: "#67e8f9",
                    boxShadow: "0 0 11px rgba(103,232,249,0.75)",
                    ...block.markerStyle,
                  }}
                />
              ) : markerContent ? (
                <span
                  style={{
                    flexShrink: 0,
                    color: "#67e8f9",
                    fontWeight: 800,
                    ...block.markerStyle,
                  }}
                >
                  {markerContent}
                </span>
              ) : null}
              <span>{item}</span>
            </div>
          );
        })}
      </div>
    );
  }

  if (block.type === "chips") {
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
          ...getAnimatedStyle(block.style, progress),
        }}
      >
        {(block.items ?? []).filter(hasDisplayText).map((item, itemIndex) => (
          <span
            key={`${item}-${itemIndex}`}
            style={{
              minHeight: 36,
              boxSizing: "border-box",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "8px 12px",
              borderRadius: 12,
              border: "1px solid rgba(125,211,252,0.28)",
              background: "rgba(14,116,144,0.18)",
              color: "#e2e8f0",
              fontSize: 16,
              fontWeight: 700,
              textAlign: "center",
              ...block.chipStyle,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    );
  }

  if (block.type === "divider") {
    return (
      <div style={getAnimatedStyle(undefined, progress)}>
        <div
          style={{
            width: "100%",
            height: 1,
            background: "rgba(125,211,252,0.2)",
            ...block.style,
          }}
        />
      </div>
    );
  }

  const layoutStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: block.layout === "row" ? "row" : "column",
    gap: 12,
    ...block.style,
  };

  return (
    <div style={getAnimatedStyle(layoutStyle, progress)}>
      <ContentBlocks blocks={block.blocks ?? []} />
    </div>
  );
};

export const ContentBlocks: React.FC<{ blocks: TemplateOverlayBlock[] }> = ({
  blocks,
}) => (
  <>
    {blocks.filter(hasRenderableContent).map((block, index) => (
      <ContentBlock
        key={block.id ?? `${block.type}-${index}`}
        block={block}
        index={index}
      />
    ))}
  </>
);
