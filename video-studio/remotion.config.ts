import {Config} from '@remotion/cli/config';
Config.setVideoImageFormat('jpeg');
// Use the browser pre-installed in this workspace (Remotion's own download host is blocked here).
Config.setBrowserExecutable('/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell');
