import React from "react";
import { useCurrentFrame } from "remotion";

const SceneFrameContext = React.createContext(1);

export const useTemplateSceneFrame = () => {
  const frame = useCurrentFrame();
  const multiplier = React.useContext(SceneFrameContext);
  return frame * multiplier;
};

export const TemplateSceneAnimationProvider: React.FC<{
  frameMultiplier: number;
  children: React.ReactNode;
}> = ({ frameMultiplier, children }) => (
  <SceneFrameContext.Provider value={frameMultiplier}>
    {children}
  </SceneFrameContext.Provider>
);
