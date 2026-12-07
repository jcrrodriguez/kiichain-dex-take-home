import { Config } from '@remotion/cli/config';

// JPEG frames decode as full-range yuvj420p; force TV-range yuv420p for X.
Config.overrideFfmpegCommand(({ type, args }) => {
  if (type !== 'pre-stitcher') return args;
  const out = args.length - 1;
  return [...args.slice(0, out), '-vf', 'scale=out_range=tv,format=yuv420p', args[out]];
});
