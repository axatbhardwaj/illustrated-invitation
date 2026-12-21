# Illustrated Invitation

A reusable wedding website template and agent skill with hand-drawn ceremony scenes, English and Hindi text, a printable schedule and calendar downloads. All sample names, dates and places are fictional.

![Three brass lanterns swing above the water at dusk](assets/animations/lanterns.webp)

## Play and edit the animations

Download the project with **Code → Download ZIP**, extract it and open [the gallery](assets/animations/index.html) in a browser. Choose from **12 moving illustrations** including the ten ceremonies, a lantern garden and a river at dawn. Pause or drag the timeline to study how a gesture works.

The [animation guide](references/animation.md) maps each study to its source and walks through drawing a new scene. Start with [the lanterns](assets/template/lanterns.js). The WebP files named `opening-*` are stills for loading. JavaScript paints the motion.

To get **one portable HTML file per animation** and an offline gallery, run this from the extracted repository with Python 3.10 or later.

```sh
python3 scripts/animations.py ../motion-studies
```

Open `../motion-studies/index.html` to browse or share a single file like `phere.html`. Each player includes the drawing code and playback controls. The gallery also exports the opening frame as a PNG. For an existing website, embed the exported file with a descriptive title.

```html
<iframe src="lanterns.html" title="Swaying brass lanterns"
        loading="lazy" style="border:0;width:100%;aspect-ratio:6/5;height:auto;min-height:320px"></iframe>
```

To use a scene in the invitation itself, change an event’s `art` value to a ceremony key or `lanterns` in [content.js](assets/template/content.js). The four sample events show a subset of the available art. The panoramic river is a standalone study.

## Try the template

Open [assets/template/index.html](assets/template/index.html) in a browser after downloading the repository. No server or package installation is required.

To start a separate site, run this command from the repository root with Python 3.10 or later.

```sh
python3 scripts/site.py new ../my-invitation
```

Edit `../my-invitation/content.js` to replace the example [content](assets/template/content.js). Open `../my-invitation/index.html` to preview both languages. Music and directions start disabled.

## Make an offline copy

```sh
python3 scripts/site.py offline ../my-invitation ../invitation.html
```

Each command requires a new destination. Check both languages, the calendar, and all addresses before sharing. Anyone with the exported file can read its contents.

## Use as a skill

The repository root contains [SKILL.md](SKILL.md), the template, fonts, artwork and helper scripts. To use it with a compatible agent, place the folder named `illustrated-invitation` in its skills directory. The instructions cover all twelve studies and how to adapt the layout for another celebration.
