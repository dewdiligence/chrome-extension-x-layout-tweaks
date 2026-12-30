# X Layout Tweaks

A Chrome extension for x.com:

1. Widens the post column and pushes both sidebars to the window edges.
2. Shrinks the icons and text in the left menu.
3. Shows the right sidebar at 70% opacity, and 100% on hover or while typing in it.
4. Gives ads a burnt orange background.

## Install

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select this folder.
4. Reload any open x.com tabs.

After editing a file, click the reload icon on the extension's card, then reload x.com.

## Adjust

Sizes, opacity and ad color are variables at the top of `styles.css`.

## Notes

- Ads are recognized by their English "Ad" or "Promoted" label. For another
  language, edit `LABEL` in `content.js`.
- The widening applies on pages that have a right sidebar, in windows at least
  about 1000px wide.
- X changes its markup often. If a tweak stops working, the selectors in
  `styles.css` or `content.js` likely need updating.
