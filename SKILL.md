---
name: illustrated-invitation
description: Draw and animate original Canvas illustrations, build reusable looping scenes and standalone HTML players, or create illustrated, scrollable wedding and celebration websites with animated ceremony scenes, bilingual invitations, event navigation, a printable schedule and an offline HTML edition. Use for animation templates, character gestures, landscapes, digital wedding cards, multi-day programmes and storybook event microsites.
---

# Illustrated invitation

Start with the runnable [template](assets/template/index.html). It opens directly in a modern browser. All sample hosts, dates, places and copy are fictional.

## Create or share an animation

For animation requests, start with the [drawing guide](references/animation.md) and [playable gallery](assets/animations/index.html). Work in a copy of the repository to keep gallery and painter paths together. For a scene alone, skip invitation setup.

- Choose the closest movement from the twelve studies. For original work, draw a new subject in the [lantern starter](assets/template/lanterns.js) or adapt the panoramic [river](assets/animations/dawn.js). The guide includes a complete flower and ripple exercise.
- Plan poses and timing, draw separate shapes, then animate joints, contact points and secondary motion. Keep the painter deterministic and independent of the DOM. Check motion at several times, the join, and the still frame.
- Run `python3 scripts/animations.py /path/to/new-folder` from the repository root. Share the chosen scene's HTML for a single animation, or the generated index for the gallery. Both work independently. For editable templates include the source and drawing guide. Only share drawings approved for the audience.

## Start a project

Use the skill directory as the working directory for these commands. Pass a new destination outside the skill, preferably an absolute path. Python 3.10+ needs no extra packages.

```sh
python3 scripts/site.py new /path/to/new-site
python3 scripts/site.py offline /path/to/new-site /path/to/invitation.html
```

The first command copies the website. The optional second command embeds the edited site into one new HTML file. Neither overwrites an existing destination. For a manually created project, copy the contents of `assets/template/`. For a site already in progress, adapt only the requested parts.

## Make the invitation theirs

1. Read the brief and any supplied programme. Confirm only material gaps such as conflicting times or unapproved public details. Keep unknowns out of guest copy. For a concept, keep examples clearly fictional.
2. Edit the new site's [content.js](assets/template/content.js). Replace both hosts, letter, greeting, closing, dates, venue, address, event names, notes and places. The calendar, itinerary, headings, navigation and title derive from these values. Search the finished site and calendar for leftover sample details.
3. Keep translated pairs in English then Hindi order, even in a single-language edition. Use `languages: ['en']` or `['hi']` to hide the switch. Update both values together or duplicate the chosen value for a monolingual edition. For other languages also adapt the UI strings, date formatter and fonts.
4. Put events in local chronological order. Each needs a unique, stable lowercase slug, a scene, a real ISO date and a 24-hour time. Reuse an illustration with a different slug for a second sitting. Choose rituals and order from the brief. The calendar creates one all-day entry per date with local times in the description.
5. Offer only music the user can use. Place a track inside the site's assets folder and set `music` to a literal local path. Leave it empty for a silent site. Verify the destination before setting `directions: true`, which enables a click-only map link. A request to build a site does not authorize publishing or messaging guests.

## Design the experience

Use the two names and a short welcome as the cover's focal point. Pair each ceremony with a concise invitation, time, place and a matching picture. The forest letter separates the cover from the programme. Adjust colour, paper, fonts and illustration scale in [style.css](assets/template/style.css). Keep meaningful text selectable. Test long names and translated copy at narrow widths.

The [scene registry](assets/template/programme.js) provides `lanterns`, `bhaat`, `mehendi`, `haldi`, `sagai`, `godh`, `sangeet`, `ghudchadhi`, `aarta`, `jaimala` and `phere`. The figures are stylized illustrations. For a different celebration replace unrelated artwork and change the cover wording, static page title and menu terms. A new animated scene needs a matching painter and 960 × 800 opening image. For static artwork use the image alone and omit its canvas and playback call.

Preserve native touch, wheel and keyboard movement. Keep the header stationary and the current section visible in the rail or drawer. During scroll, defer costly canvas drawing until movement settles. Leave the cover and shared welcome SVG definitions ready so Home can paint immediately. Respect reduced motion, manual pause and dialog focus.

## Check the handoff

- Verify direct event hashes, Home from the last page, the drawer, keyboard focus, both language choices, print and an imported calendar. Compare the itinerary to the supplied programme.
- Check normal wheel movement, abrupt returns, phone width, text selection and playback after a pause. Inspect the first Home frame as well as the settled view. Report device gaps.
- For offline export keep the bundled HTML tags and script order. Use root-level classic scripts at the end of the body, one stylesheet and literal asset paths under `assets/`. The helper handles this trusted format only. Test the exported file without network access.
- Before sharing, inspect filenames, illustrations, initials, comments, print styles, image and audio metadata, map links, calendar IDs and preview tags. Remove unapproved details and unused private files, including unselected translations. The source remains readable. A robots directive is not access control.
- Deliver only the new site folder or standalone file requested. Keep the bundled font license notices. The rose collages use public-domain botanical illustrations by Pierre-Joseph Redouté.
