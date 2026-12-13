import { mkdirSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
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

const scenes = config.scenes.filter(
  (scene) =>
    scene.enabled && (scene.type === "intro" || scene.type === "step"),
);
if (scenes.length === 0) {
  throw new Error(
    "Enable at least one intro or step scene before exporting PNGs.",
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
  const frame = Math.max(startFrame, endFrame - fadeFrames - 1);
  const filename = `${scene.id.replace(/[^a-z0-9_-]/gi, "-")}.png`;
  const outputPath = resolve(outputDir, filename);
  const props = JSON.stringify({
    showVideoBackground: false,
    showProgressTracker: false,
  });
  const executable = process.platform === "win32" ? "npx.cmd" : "npx";
  const result = spawnSync(
    executable,
    [
      "remotion",
      "still",
      "src/index.ts",
      "TemplateOverlay",
      outputPath,
      `--frame=${frame}`,
      `--props=${props}`,
      "--image-format=png",
      "--overwrite",
    ],
    { cwd: rootDir, stdio: "inherit" },
  );

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
