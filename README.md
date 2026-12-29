# Fast Downloader

![Fast Downloader](images/wallpaper.jpg)

A Chrome and Edge extension for multi-part downloads. Paste your links, press one button, and it does the clicking for you.

**Supported links:** `https://fuckingfast.co/` only.

## Features

- Takes up to 200 links at once
- Opens each link and presses the download button
- Starts new downloads without waiting for earlier ones to finish
- Closes each tab once its download starts
- Puts links that didn’t start back in the box so you can retry them

## Install

1. On this GitHub page, click **Code → Download ZIP**, then extract it.
2. Open `chrome://extensions` or `edge://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the folder that contains `manifest.json`.
5. In your browser’s download settings, turn off the option that asks where to save each file.

## Use

1. Click the **Fast Downloader** icon (it may be under the puzzle button).
2. Paste your links, one per line.
3. Press **Download all**.
4. Keep the Fast Downloader tab open until it finishes.

The extension opens one link every 2 seconds. After the last one, if nothing new starts for 2 minutes, it closes the remaining tabs and returns their links to the box. Check your downloads before retrying, so you don’t get a file twice.

While the extension is on, it presses the download button on any `fuckingfast.co` page you open. Turn it off when you’re not using it.

## Troubleshooting

| Problem | What to try |
| --- | --- |
| A tab shows a human check | Complete it in that tab |
| The browser asks where to save every file | Turn that option off in the download settings |
| The site starts refusing downloads | Wait a while, then use smaller batches |
| Nothing happens on any link | The site may have changed. Open an issue here |

## Permissions

| Permission | Why it’s needed |
| --- | --- |
| `downloads` | To see when a download starts |
| `webRequest` | To tell which tab a download came from |
| Access to `fuckingfast.co` | To press the download button on its pages |

The extension collects no data and has no server of its own.

## Disclaimer

Use this tool only for files you have the right to download, and follow the site’s terms. This project isn’t affiliated with `fuckingfast.co`.

## Credits

© ThesquadKLR
