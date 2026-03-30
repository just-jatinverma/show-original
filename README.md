# Only Original Tweets

A browser extension that hides reposted content on X (formerly Twitter), showing only original tweets in your timeline.

## Features

- Automatically hides reposted tweets from your X.com timeline
- Continuously monitors the page as you scroll and loads new content
- Clean, distraction-free viewing experience

## Installation

1. Open Chrome/Edge and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked**
4. Select this project folder (`show-orginal`)
5. The extension is now active on X.com

## Usage

Once installed, simply visit [X.com](https://x.com) and browse your timeline. Reposted tweets will be automatically hidden, leaving only original content visible.

## How It Works

The extension injects a content script that:
1. Scans all article elements (tweets) on the page
2. Checks the `data-testid="socialContext"` attribute for repost indicators
3. Removes any tweets identified as reposts
4. Uses a `MutationObserver` to monitor DOM changes and hide reposts as new content loads

## Manifest Version

Built with [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/intro/) for modern Chrome/Edge browsers.

## License

MIT
