# RLY on iPhone 11

## Open and install

Open the published RLY link in Safari. The site is currently public to anyone with the link for participant testing.

Use Safari's Share menu → Add to Home Screen → Add. If your iOS version offers “Open as Web App”, leave it enabled. Launch RLY from the new Home Screen icon.

Apple instructions: https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios

## What to expect

- The prototype supports the iPhone 11's portrait layout, larger tap targets, space around the home indicator, and form text sized to avoid input-focus zoom.
- Tasks and progress are saved locally on the device/browser. A new browser/device starts empty; no sample data is preloaded. Your Mac's existing tasks are not automatically transferred; use JSON backup/restore if you want to move them manually.
- Internet is required to open/reload the hosted app. Once open, approved work can continue in the existing page while offline. No offline installation cache is included.
- If iOS closes the page, a running session recovers paused at its last saved checkpoint. Resume explicitly. Background alarms and lock-screen notifications are not implemented.
- This is a browser prototype with a Home Screen shortcut, not an App Store native app.
- No Google Calendar account is connected or modified. Dates use Europe/Dublin; deadlines are optional and have a selectable date/time.

## Check on your actual phone

Browser verification used a 414×896 viewport. Physical iPhone/Safari verification still needs you: open the link, add it to Home Screen, create and start/pause a task, type in the task dialog, rotate the phone, background/reopen it, and confirm the saved timer and navigation are usable.

## Testing status

Your personal walkthrough was reported complete, with no changes requested. User tests with 3–5 participants are authorized and prepared in USER_TESTS.md. No participant results have been collected. Use the owner's phone for in-person testing; remote participants need an explicit sharing/access choice before they can open the private Site. Phase 4 remains open and Phase 5 has not started.

After stopping a task session, choose Useful time or Wasted time. Pending classification is saved if the page closes. Returning users retain saved local work; Start fresh is an explicit, confirmed Settings action.
