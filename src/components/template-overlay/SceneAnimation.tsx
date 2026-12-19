import React from "react";
import { useCurrentFrame } from "remotion";

const SceneFrameContext = React.createContext(1);
const SceneAnimationContext = React.createContext(true);

export const useTemplateSceneFrame = () => {
  const frame = useCurrentFrame();
  const multiplier = React.useContext(SceneFrameContext);
  return frame * multiplier;
};

export const useTemplateSceneAnimationsEnabled = () =>
  React.useContext(SceneAnimationContext);

export const TemplateSceneAnimationProvider: React.FC<{
  frameMultiplier: number;
  animate: boolean;
  children: React.ReactNode;
}> = ({ frameMultiplier, animate, children }) => (
  <SceneAnimationContext.Provider value={animate}>
    <SceneFrameContext.Provider value={frameMultiplier}>
      {children}
    </SceneFrameContext.Provider>
  </SceneAnimationContext.Provider>
);
