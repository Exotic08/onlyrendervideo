import {Config} from '@remotion/cli/config';

Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setCrf(15);
Config.setVideoImageFormat('png');
Config.setStillImageFormat('png');
Config.setAudioCodec('aac');
Config.setAudioBitrate('256k');
Config.setConcurrency(2);
Config.setX264Preset('medium');
Config.setColorSpace('bt709');

// Supersample the fine snow, ribbon outlines and subpixel camera transforms.
// Perform the reduction in the existing BT.709 conversion, before H.264.
// Other Remotion commands (Studio, stills, etc.) keep their own scale.
if (process.env.npm_lifecycle_event === 'render') {
  Config.setScale(2);
  Config.setConcurrency(1);
  Config.setTimeoutInMilliseconds(120_000);
  Config.overrideFfmpegCommand(({args}) => args.map(arg =>
    typeof arg === 'string'
      ? arg.replace('zscale=matrix=709:', 'zscale=w=1920:h=1080:filter=lanczos:matrix=709:')
      : arg));
}
