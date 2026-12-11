import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  getReusableTemplate,
  type ReusableTemplateId,
  type TemplateCustomizationProps,
} from "../templates/reusableTemplates";

export type ReusableTemplateOverlayProps = TemplateCustomizationProps & {
  videoSrc: string;
  templateId: ReusableTemplateId;
  overlayStartFrame?: number;
  overlayDurationInFrames?: number;
};

const resolveVideoSrc = (src: string) =>
  /^(https?:|file:|data:)/.test(src) ? src : staticFile(src);

export const ReusableTemplateOverlay: React.FC<
  ReusableTemplateOverlayProps
> = ({
  videoSrc,
  templateId,
  overlayStartFrame = 0,
  overlayDurationInFrames,
  primaryText,
  secondaryText,
  accentColor,
}) => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const template = getReusableTemplate(templateId);
  const TemplateComponent = template.component;
  const start = Math.max(0, Math.round(overlayStartFrame));
  const duration = Math.max(
    1,
    Math.min(
      durationInFrames - start,
      Math.round(
        overlayDurationInFrames ??
          Math.max(1, durationInFrames - start),
      ),
    ),
  );

  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={resolveVideoSrc(videoSrc)}
        muted={false}
        pauseWhenBuffering
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        volume={1}
      />
      {frame >= start ? (
        <Sequence
          key={`${templateId}-${start}`}
          from={start}
          durationInFrames={duration}
          premountFor={12}
        >
          <TemplateComponent
            primaryText={primaryText}
            secondaryText={secondaryText}
            accentColor={accentColor}
          />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
