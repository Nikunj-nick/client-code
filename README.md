# Lantern — Interactive Invitation Demo

A free, static website demo for an original animated digital wedding invitation. It has a lantern-lighting opening, a curtain reveal, sample invitation details, a copyable share link, and an RSVP interaction that runs locally in the browser.

## Run the demo

Open `index.html` in a modern browser. No build tools or installation are required. For the clipboard button to work reliably, use HTTPS or localhost (for example, GitHub Pages or Vercel).

## Put it online for free

### GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then save.
4. After GitHub Pages publishes the site, use the displayed URL. The invitation's **Copy invitation link** button adds `#invite` so guests land on the opened invite.

### Vercel

Import this GitHub repository into Vercel and deploy it as a static site. No build command is needed; the output directory is the repository root.

## Customize the demo

Edit the sample names, date, and venue in `index.html`. Colors, typography, and animation are in `styles.css`; interaction logic is in `script.js`.

## Demo limitations

This is a front-end prototype. RSVP responses are not saved or sent to the hosts, and there is no checkout, account system, template editor, or database yet. Those features need a backend before using this for real customer events. The visuals are an original design inspired by the general idea of an interactive invitation, not a reproduction of another site's artwork or source code.
