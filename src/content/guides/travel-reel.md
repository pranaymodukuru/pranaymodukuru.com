---
title: Make your own 2026 travel reel
summary: List your trips, paste one prompt into Claude Code, and it builds the animated globe video for you. You don't write any code.
date: 2026-12-24
image:
  src: /guides/travel-reel.jpg
  alt: "Final frame of the reel: a globe with flight routes and the total distance travelled in 2026"
ogImage: /guides/travel-reel-og.jpg
cta:
  label: Get the prompt
  href: "#paste-this-into-claude-code"
---

> **On your phone?** You need a computer for this. Save the DM, then open **pranaymodukuru.com/guides/travel-reel** on your computer.

## What you need

- [Claude Code](https://claude.com/claude-code), the app that builds the video. Check which Claude plan includes it.
- [Node.js](https://nodejs.org) and Google Chrome, which draw the frames.
- [ffmpeg](https://ffmpeg.org), which turns the frames into a video.

Not sure how to install these? Ask Claude Code to help you set them up.

## Find your trips

- **Google Maps Timeline:** export it from your phone's location settings. It may only go back three months if auto-delete is on.
- **Email:** search for flight, train and hotel bookings.
- **Calendar and photos:** they show where you were, and when.

## Write them as a simple list

Add the date, the places and how you travelled. Short notes are fine, and Claude will ask if something is unclear. For example:

```text
Home: Berlin
14 Feb: train to Prague, back 16 Feb
3 May: flight to Lisbon, bus to Sintra, flight home 8 May
20 Aug: car to Hamburg, back the same day
```

## Paste this into Claude Code

Open Claude Code in a new, empty folder. Paste the prompt and add your list at the end.

```prompt
Build me a vertical travel recap video (1080x1920, 30 fps, about 58 seconds) titled "How far did I travel in 2026?".

Look:
- A realistic 3D Earth made with Three.js, using a satellite texture, with crisp coastlines and country borders drawn on top.
- Start on the full globe, zoom to my home, then follow each trip in date order with a smooth camera. Zoom in for short trips, out for long flights.
- Move an icon along each route: plane, train, car, bus, boat or motorbike. Flights are solid blue lines, everything else dashed orange lines. Keep finished routes on the map, slightly faded.
- Always show the title, the date, a running km counter, and the current place with its country flag.
- End on the full globe with total km, places, countries and trips.
- Keep text away from the bottom 320 px, where Instagram puts its buttons.

Rules:
- Keep my trips in one trips.json file so I can edit them easily.
- Use great-circle distance for flights. For road and rail, use the straight-line distance x 1.2 and tell me it is an estimate.
- Render frame by frame in headless Chrome and join the frames with ffmpeg into an MP4, so the motion is perfectly smooth.
- Show me sample frames first and fix any problems before the full render.
- Ask me about any trip where the date or transport is unclear.

My trips:
(paste your list here)
```

## Ask for changes

Look at the sample frames, then say what you want in plain words:

- "Add a boat trip to Capri on 5 May"
- "Slow down the last trip"
- "Make the text bigger"

## Add music and post

Open the video in Instagram's Edits app, add a song from its music library and post it. Keep the video under 60 seconds, because Edits can save longer ones without the music.

Tag [@pranay.studios](https://www.instagram.com/pranay.studios/) so I can see it.

> **Keep your trip files private.** Your Timeline export and trips.json show where you live and when you're away.
