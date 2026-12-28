// Makes the two hero videos from one source file.
// Usage: npm run compress-video -- path/to/source.mp4
import { spawn } from "node:child_process";
import ffmpeg from "ffmpeg-static";

const source = process.argv[2];
if (!source) {
  console.error("Usage: npm run compress-video -- path/to/source.mp4");
  process.exit(1);
}

const encode = (width, crf, output) =>
  new Promise((resolve, reject) => {
    const args = [
      "-y", "-loglevel", "error", "-i", source, "-an",
      "-vf", `scale=${width}:-2`,
      "-c:v", "libx264", "-preset", "slow", "-crf", String(crf),
      "-pix_fmt", "yuv420p", "-movflags", "+faststart", output,
    ];
    spawn(ffmpeg, args, { stdio: "inherit" }).on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`ffmpeg exited with ${code}`)),
    );
  });

await Promise.all([
  encode(1600, 29, "public/video/office.mp4"),
  encode(960, 30, "public/video/office-small.mp4"),
]);
