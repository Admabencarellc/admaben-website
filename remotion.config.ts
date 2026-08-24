import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// Some sandboxed environments block Remotion's headless-Chrome download but
// already have a browser on disk (e.g. Playwright's). Point at it via env
// var instead of hardcoding a path here.
if (process.env.REMOTION_BROWSER_EXECUTABLE) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
}
