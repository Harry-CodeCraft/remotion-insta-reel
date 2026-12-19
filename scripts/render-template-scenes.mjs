import { mkdirSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_FORMATS, BufferSource, Input } from "mediabunny";
import ts from "typescript";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const configPath = resolve(rootDir, "src/data/templateOverlayConfig.ts");
const outputDir = resolve(rootDir, "out/template-scenes");
const source = readFileSync(configPath, "utf8");
const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ES2022,
    target: ts.ScriptTarget.ES2022,
    verbatimModuleSyntax: true,
  },
  reportDiagnostics: true,
});
const errors = (transpiled.diagnostics ?? []).filter(
  (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
);
if (errors.length > 0) {
  const messages = errors.map((diagnostic) =>
    ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"),
  );
  throw new Error(messages.join("\n"));
}
const configModule = await import(
  `data:text/javascript;base64,${Buffer.from(transpiled.outputText).toString("base64")}`
);
const config = configModule.templateOverlayConfig;

if (!Array.isArray(config.scenes) || !Number.isFinite(config.fps)) {
  throw new Error("Template overlay config must define fps and a scenes array.");
}

const sceneExport = config.sceneExport ?? { format: "png" };
if (!["png", "gif", "mp4"].includes(sceneExport.format)) {
  throw new Error('sceneExport.format must be "png", "gif", or "mp4".');
}

const videoPath = resolve(rootDir, "public", config.videoSrc);
const videoInput = new Input({
  formats: ALL_FORMATS,
  source: new BufferSource(readFileSync(videoPath)),
});
const videoTracks = await videoInput.getVideoTracks();
let compositionDurationFrames = Number.POSITIVE_INFINITY;
if (videoTracks.length > 0) {
  const durationSeconds =
    (await videoInput.getDurationFromMetadata(videoTracks)) ??
    (await videoInput.computeDuration(videoTracks));
  if (Number.isFinite(durationSeconds) && durationSeconds > 0) {
    compositionDurationFrames = Math.floor(durationSeconds * config.fps);
  }
}
videoInput.dispose();

const enabledScenes = config.scenes.filter(
  (scene) =>
    scene.enabled &&
    (scene.type === "intro" ||
      scene.type === "step" ||
      scene.type === "outro"),
);
const scenes = sceneExport.sceneIds
  ? enabledScenes.filter((scene) => sceneExport.sceneIds.includes(scene.id))
  : enabledScenes;
const missingSceneIds = (sceneExport.sceneIds ?? []).filter(
  (id) => !enabledScenes.some((scene) => scene.id === id),
);
if (missingSceneIds.length > 0) {
  throw new Error(
    `sceneExport.sceneIds must reference enabled scenes. Unknown or disabled: ${missingSceneIds.join(", ")}.`,
  );
}
if (scenes.length === 0) {
  throw new Error(
    `Enable at least one intro, step, or outro scene before exporting ${sceneExport.format.toUpperCase()} files.`,
  );
}

mkdirSync(outputDir, { recursive: true });

for (const scene of scenes) {
  const startFrame = Math.round(scene.startSeconds * config.fps);
  const endFrame = Math.round(scene.endSeconds * config.fps);
  const durationFrames = endFrame - startFrame;
  const fadeFrames = Math.min(
    config.fadeFrames,
    Math.floor(durationFrames / 4),
  );
  const sceneFrame = Math.max(startFrame, endFrame - fadeFrames - 1);
  const frame = Math.min(
    sceneFrame,
    Math.max(startFrame, compositionDurationFrames - 1),
  );
  const filename = `${scene.id.replace(/[^a-z0-9_-]/gi, "-")}.${sceneExport.format}`;
  const outputPath = resolve(outputDir, filename);
  const props = JSON.stringify({
    showVideoBackground: false,
    showProgressTracker: false,
    animateOverlays: sceneExport.animateOverlays ?? false,
    sceneIds: [scene.id],
  });
  const executable = process.platform === "win32" ? "npx.cmd" : "npx";
  const args =
    sceneExport.format === "png"
      ? [
          "remotion",
          "still",
          "src/index.ts",
          "TemplateOverlay",
          outputPath,
          `--frame=${frame}`,
          `--props=${props}`,
          "--image-format=png",
          "--overwrite",
        ]
      : [
          "remotion",
          "render",
          "src/index.ts",
          "TemplateOverlay",
          outputPath,
          `--frames=${startFrame}-${Math.max(startFrame + 1, endFrame - 1)}`,
          `--codec=${sceneExport.format === "gif" ? "gif" : "h264"}`,
          `--props=${props}`,
          ...(Number.isFinite(sceneExport.scale)
            ? [`--scale=${sceneExport.scale}`]
            : []),
          ...(Number.isInteger(sceneExport.everyNthFrame)
            ? [`--every-nth-frame=${sceneExport.everyNthFrame}`]
            : []),
          "--overwrite",
        ];
  const result = spawnSync(executable, args, {
    cwd: rootDir,
    stdio: "inherit",
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
