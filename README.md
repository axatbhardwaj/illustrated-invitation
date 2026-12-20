# Illustrated Invitation

A reusable wedding website template and agent skill with hand-drawn ceremony scenes, English and Hindi text, a printable schedule and calendar downloads. All sample names, dates and places are fictional.

![An illustrated couple sitting beside a ceremonial fire](assets/template/assets/opening-phere.webp)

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

The repository root contains [SKILL.md](SKILL.md), the template, fonts, artwork and helper scripts. To use it with a compatible agent, place the folder named `illustrated-invitation` in its skills directory. The instructions cover all ten scenes and how to adapt the layout for another celebration.
