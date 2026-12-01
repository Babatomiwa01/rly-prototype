# RLY prototype

Private source repository for the RLY interactive prototype. Phase 4 remains open; Phase 5 has not started.

## Run locally

Requires Python 3; no package installation or build step is needed.

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173. On macOS you can also run `./start.command`.

## Run checks

Requires Node.js. The six test files currently contain 146 passing assertions.

```sh
node --check dist/app.js
for test in checks/*.test.cjs; do node "$test" || exit 1; done
```

The `dist/` folder contains the full app. `checks/` contains regression checks and fictional legacy fixtures. New app installs start empty. Tasks and time records stay in each browser; Google Calendar is not connected. Settings include dark mode and deleted-task recovery. This source snapshot also includes optional pause reasons, which are newer than the last confirmed hosted release.

The existing hosted prototype remains at https://rly-prototype-6acbdd.sobandetomiwa.chatgpt.site. GitHub upload does not redeploy it. Hosting-specific configuration and credentials are excluded from this repository.

---

# RLY — Phase 4 prototype

Current revision: 13 November 2026. Phase 4 remains open; Phase 5 has not started. The site is public to anyone with the link and Google Calendar is not connected or modified.

## Current behaviour

- New browser/device installs start with zero tasks, calendar events, plans, work records or example results. Returning users retain local work. Existing version-one data is migrated without erasing it; use Settings → Start fresh if you explicitly want to remove old demonstration work (export a backup first).
- The RLY symbol and wordmark appear in a brief coloured launch animation on each page load, not during navigation. Reduced-motion preferences disable the animation.
- Tasks have a name and estimate. A deadline is optional and initially disabled. Enabling it exposes a selectable date and a time in Europe/Dublin. Original and revised deadlines retain their dates and history.
- Timetable uses a selectable planning day and a 09:00–17:00 planning window. Future deadlines do not constrain earlier planning days; overdue deadlines cannot be scheduled on a later day. Approved task blocks and simulated commitments belong to their own date. New schedules require explicit approval, and stale proposals must refresh.
- Task timers use the current Dublin date/time. Work can start without a scheduled block after an explicit confirmation; no schedule or calendar times change. One task can run at a time. Pause/resume and recovery checkpoints preserve active time.
- After Finish task or Save progress & stop, the timer stops and asks for one of two classifications: Useful time (focused on the task), or Wasted time (doing something else). The stopped session is persisted until classified, including across reloads. Waiting on this screen never adds active/paused time.
- Useful sessions contribute to the task's recorded work; a useful finish marks it complete. Wasted sessions are recorded as unfinished and do not reduce remaining task work, even if the user reached reflection through Finish task. This is explained before the choice. Partial useful sessions remain unfinished.
- Progress has a date selector, useful/wasted totals and percentages, a time breakdown, task/session details and original/current punctuality. Earlier records are labelled unclassified; no historical classifications are invented. Pauses are excluded from useful/wasted totals.
- JSON backup/restore supports the old and current schemas with validation and replacement confirmation. CSV export includes time-use classification and deadline dates. Failed classification saves retain the pending session so the user can retry.

## Launch and iPhone

Published site: https://rly-prototype-6acbdd.sobandetomiwa.chatgpt.site (public access enabled for testing).
For local preview run `./start.command` and open http://127.0.0.1:4173.
See IPHONE.md for Safari/Home Screen setup. Data stays in the browser/device and is not automatically synchronized or isolated by a separate app login. Private hosting currently restricts access to the owner.

## Verification

- JavaScript syntax check passed.
- 16 scheduler, 22 focus/timer and 29 first-use/date/time-use assertions pass (67 total).
- Browser checks on a separate test origin verified empty initial state, disabled deadline default, future deadline selection, wasted/useful classification, time breakdown, and pending-classification recovery after reload.
- Reflection and Progress were inspected at 414×896. Test records were created only in the separate local test origin, not in the hosted user's data. Physical iPhone/Safari testing remains a user/device check.
- Legacy sample fixtures exist only under checks/ for regression tests; they are absent from the deployed static application.

## Baseline and remaining work

The Phase 4 baseline was retrieved from Buzz Weekly Calendar Review and Calendar Trial Evaluation. Its 11 decisions cover the Plan → Execute → Learn workflow, responsive/mobile design, interactive prototype, essential task fields, timetable approval, focus, completion summaries, bottom navigation, conflicts on Today, progress charts/details, and a personal walkthrough followed by 3–5 user tests. The user approved the subsequent RLY branding and the latest blank-first-use, deadline and reflection changes.

The owner completed a personal walkthrough of the previous version with no changes requested. This revision needs a brief retest of the changed flows. The 3–5 participant sessions are authorized and prepared, with no independent participant results recorded. See USER_TESTS.md and USER_TEST_RESULTS.csv.

Remaining limitations: grouped whole-plan approval rather than individual conflict-group decisions; no automatic split-session transitions; no multi-device sync; no service worker for reopening offline; no background alarm or lock-screen notification; no live Calendar integration. Offline work remains available in an already-open page, but reopening/reloading needs the site or local server. No phase closure or transition is implied by this update.

## Approved logo selection

The owner selected handwritten option 4, Flourish, replacing the earlier Brush selection before implementation. Its original paths are used in the sidebar/launch symbol and Home Screen icons. The favicon uses the same paths with a slightly heavier stroke for small sizes. The RLY wordmark stays beside the symbol. This revision changes branding only; app behaviour and browser data are untouched.

## Duration and Progress presentation — 14 November 2026

Timers automatically show HH:MM:SS for durations of an hour or more, and MM:SS below an hour. This applies to remaining, active, paused, overtime and the session bar. Labels identify the format. Longer values use smaller type to fit mobile screens. Estimates and reports display human-readable hours/minutes rather than large decimal-minute counts; precise session durations remain in details.

Progress now has two headline values, Useful and Wasted, with their breakdown. The redundant total card and session-count statistics are removed from the overview. Per-task rows show useful/wasted time. Estimated-versus-recorded charts, individual sessions, paused time, earlier unclassified work and deadline results remain available in task details. Earlier unclassified work is excluded from useful/wasted percentages and retained without automatic classification. Recorded times and classifications are unchanged.

Validation: 28 duration/presentation assertions plus the existing 67 regression assertions pass (95 total). Tests cover hour boundaries, the screenshot examples, long pauses, and preserved records after rendering.

Browser verification for this revision used a separate local origin and normal task entry. A three-hour estimate displayed as 03:00:00 and remained readable at 414×896. The simplified Progress screen showed only Useful/Wasted headline cards and retained task details. No hosted browser data was modified by these engineering checks.

## Pause reasons — 18 November 2026

Optional pause labels appear after Resume; the timer resumes before the prompt. Label now or choose Label later. In Progress, open View details → Pause reasons to label or edit existing pauses. Categories include bathroom, food/drink, rest/stretching, YouTube, social media, browsing, surroundings/noise, someone interrupting, other, and unspecified. Each activity supports an optional note. A pause can be split between activities, with durations required to match its full recorded length. Reasons remain separate from useful/wasted active-session classification.

Historical pauses default to Unspecified, including records containing only an interruption total. Labels and notes persist with JSON backups and are included in the CSV history pauseReasons column. Labelling does not alter useful time, recorded pause duration, or completion status. Save failures preserve previous labels. Schema version 2 remains backward compatible; new optional metadata is validated on restore.

Validation: 33 pause-reason assertions plus 113 existing scheduling, focus, time-use, presentation and appearance/deletion assertions passed. Browser interaction verification is not claimed. Live publication is pending user approval after automatic approval review rejected external source-repository access; local files are updated.
