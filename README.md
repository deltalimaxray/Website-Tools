# Website-Tools

A lightweight, client-side collection of browser-based web utilities, micro-asset studios, and dependency inspectors built to run with zero build steps, zero server backends, and zero external framework lock-in.

> **Developer Note (Raiden Int. & Google AI):**  
> This repository was put together in collaboration with Google AI as an open, client-side sandbox for web builders, tinkerers, and CMS integrators. Every tool is self-contained, portable, and released freely so anyone can drop these micro-utilities straight into their own projects.

---

## Included Tools

* **`studio.html` (Cursor & Micro-Asset Morph Studio):** Drag and drop any `.svg`, `.png`, `.webp`, or `.gif` asset (or start from built-in vector presets), apply frame-by-frame GIF-style morph loops (`Pulse`, `Radar Spin`, `Hue Cycle`), test the live cursor in-browser, and export a compact CSS Data-URI or standalone `.js` bundle for any website or CMS.
* **`sandbox.html` (UNPKG Package & Dependency Mapper):** Query live npm package metadata (`/?meta` and `package.json`) directly from the [UNPKG](https://unpkg.com) edge CDN to inspect foldable file trees, bundle sizes, and dependency maps without installing anything locally.
* **`cursor.js` (Cinematic Fiber-Optic Pointer Trail):** A lightweight HTML5 `<canvas>` overlay that renders directional cyan and orange fiber-optic strands with gravity-dripping sparks behind the mouse pointer.
* **`menu.html` (Shared HUD Navigation & Footer Loader):** Single-source navigation bar, global search strip, and footer template injected across every page via native `fetch()`.

---

## Quick Start

1. Clone or download this repository, or enable **GitHub Pages** on the `main` branch.
2. Open `studio.html` or `sandbox.html` directly in any modern browser—no `npm install`, bundler, or server runtime is required.
3. To embed an exported cursor bundle into another site or CMS (WordPress, Shopify, Webflow, or static HTML), copy the generated snippet from `studio.html` and paste it before your closing `</body>` tag.

---

## Related Repository

* **[Network-Tools](https://github.com):** Companion suite covering IPv4 CIDR subnetting, 32-bit protocol reduction, EFM channel modulation visualizers, 16-bit internal framing, and GB/US/EU dial-up modem synthesis.

---

## Public Domain / Freeware Notice

All code, HTML/CSS templates, and JavaScript utilities in **Website-Tools** are released into the public domain without copyright or license restrictions (**Unlicense / CC0 equivalent**). Fork, modify, compile, or embed them freely in personal or commercial projects.
