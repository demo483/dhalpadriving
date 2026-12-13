# Dhalpa Driving Center — Website

A static, responsive website for Dhalpa Driving Center, a driving school in Nepal.
Built with HTML5, Tailwind CSS and vanilla JavaScript. No framework, no backend, no database.

## Pages

| File | Page |
|---|---|
| `index.html` | Home (hero, highlights, popular packages, why choose us, scroll-linked driving journey, instructors, testimonials, CTA) |
| `packages.html` | Packages (choose Bike / Scooter or Car, then see only those packages) |
| `about.html` | About Us |
| `gallery.html` | Gallery (photos and YouTube videos in one grid, lightbox with keyboard support) |
| `contact.html` | Contact (contact details, WhatsApp inquiry form, Google Maps placeholder) |

## Project structure

```
driving-center/
├── index.html · packages.html · about.html · gallery.html · contact.html
├── assets/
│   ├── css/
│   │   ├── input.css        Tailwind source file (used for production builds)
│   │   ├── style.css        Brand tokens, components, animations (edit here for design changes)
│   │   └── tailwind.css     Generated production CSS (created by `npm run build:css`)
│   ├── js/
│   │   ├── main.js          Navbar, mobile menu, reveals, back-to-top, shared helpers, WhatsApp constant
│   │   ├── packages.js      PACKAGES data, package cards, vehicle filtering, WhatsApp package inquiry
│   │   ├── contact.js       Contact form validation and WhatsApp message
│   │   ├── gallery.js       GALLERY_ITEMS data (photos and videos), grid, lightbox
│   │   └── road-animation.js Scroll-linked road and motorcycle (SVG)
│   └── images/              Your photos go here (see assets/images/README.md)
├── package.json
├── README.md
└── .gitignore
```

## 1. Run the website locally

No installation is needed for basic viewing. The site works by opening `index.html`, but some browsers block features on `file://` URLs, so a local server is recommended.

**Option A: any static server**
```bash
# From the driving-center folder
npx --yes serve . -l 3000
# then open http://localhost:3000
```

**Option B: VS Code** — install the "Live Server" extension, then right-click `index.html` and choose *Open with Live Server*.

**Option C: Python** (if installed)
```bash
python3 -m http.server 3000
```

Development uses the Tailwind browser CDN (`@tailwindcss/browser@4`) in each page's `<head>`, so no build step is required for editing.

## 2. Build the Tailwind CSS (production)

The CDN script is convenient but compiles styles in the browser. For production, generate one small CSS file:

```bash
npm install            # installs Tailwind CLI (first time only)
npm run build:css      # writes assets/css/tailwind.css (minified)
```

Then, in **each of the five HTML files**, swap the CDN line for the built file:

```html
<!-- Remove this line: -->
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<!-- Add this line in its place: -->
<link rel="stylesheet" href="assets/css/tailwind.css">
```

Keep `<link rel="stylesheet" href="assets/css/style.css">` in place. Run `npm run build:css` again whenever you add new Tailwind classes to the HTML or JavaScript. The `@source` lines in `input.css` tell Tailwind which files to scan.

`npm run dev` starts the local server from the `package.json` scripts.

## 3. Add or replace images

All images live in `assets/images/`. The photos currently used are listed in [`assets/images/README.md`](assets/images/README.md).

- Until a file exists, its area shows a labelled placeholder with the file name. No broken-image icons appear.
- To replace a photo, save the new one over the old file (same name). It appears automatically.
- To use a different file on a page, edit its `data-media` attribute. `data-focus` chooses which part of the photo stays visible when it is cropped:
  ```html
  <div data-media="bike-lesson-instructor.webp" data-alt="Describe the picture" data-aspect="aspect-[4/3]" data-focus="center 80%"></div>
  ```
- Home page slider photos: `HERO_SLIDES` in `assets/js/hero-slider.js`.
- Gallery photos and videos: `GALLERY_ITEMS` in `assets/js/gallery.js`.

## 3b. Videos (YouTube)

- **Home page:** the "Watch video" button under the slider plays the video inside the slider. Press it again ("Close video"), use the arrows, or press Escape to go back to the photos. To change the video, edit `youtubeId` in `HERO_VIDEO` (`assets/js/hero-slider.js`). The id is the part after `/embed/` in YouTube's embed code.
- **Gallery:** videos are entries with `type: 'video'` in `GALLERY_ITEMS` (`assets/js/gallery.js`). Use `ratio: '16/9'` for normal videos and `ratio: '9/16'` for vertical ones. To add a video, copy one of the video lines and change `youtubeId`, `title` and `caption`.
- Videos only download when a visitor presses the button or opens the tile, so the pages stay fast.
- Every player has a "Not playing? Watch on YouTube" link as a backup.

### To see the videos play inside the page
YouTube does not allow embedded videos on a page opened straight from a folder (the address starts with `file://`). Nothing in the code can change that. Open the site through a web address instead:

- **Windows (easiest):** double-click **`start-website.bat`** in the project folder. It starts a small local server (nothing to install) and opens `http://localhost:3000`. Keep the black window open while you use the site; close it to stop. (It runs `tools/serve.ps1`.)
- Or run `npm run dev` and open `http://localhost:3000`.
- Or deploy to Cloudflare Pages (section 9). The live site plays videos normally for every visitor.

If you do open the site as a file, the video area shows a short message explaining this, with a "Watch on YouTube" button.

## 4. Change package information

All package data is in one place: the `PACKAGES` array at the top of `assets/js/packages.js`.

```js
{
  id: 'bike-package-a',          // unique, no spaces
  name: 'Bike Package A',        // shown on the card and in the WhatsApp message
  vehicleType: 'bike',           // 'bike' or 'car'
  description: 'Short summary.',
  price: 15000,                  // number -> "NPR 15,000"; null -> "NPR —"
  duration: '4 weeks',           // null -> "DURATION —"
  numberOfClasses: 12,           // null -> "NUMBER OF CLASSES —"
  features: ['Feature one', 'Feature two'],
  isPopular: true                // shows the "Most popular" badge and appears first on the home page
}
```

- **Edit** a value: change it in the array.
- **Add** a package: copy an object, give it a new `id`, and save.
- **Remove** a package: delete its object.
- The packages page and the homepage preview both update from this array. Do not copy package details into the HTML.
- To add a new vehicle category, update `VEHICLE_LABELS` and add a selection card in `packages.html`.

## 5. Change the WhatsApp number

The number is defined once in `assets/js/main.js`:

```js
const WHATSAPP_NUMBER = '9779823383138';   // international format, digits only, no "+"
```

Change it there. The package inquiry buttons, contact form and floating WhatsApp button use this value. The floating button links in the HTML use the same number. Update those five `href` values if you change the number (search the project for `9779823383138`).

## 6. Edit business contact details

- **Footer and contact page** (`contact.html`): the phone, address, opening hours and email are placeholders. Replace the text in the `<span>` and `<p>` elements marked `(placeholder)`.
- **Social links** (footer on every page): the `href="#"` links are placeholders. Replace `#` with your Facebook, Instagram, YouTube or TikTok URLs.
- **Google Maps** (`contact.html`): replace the contents of `#google-map-placeholder` with your embed `<iframe>` code from Google Maps (Share → Embed a map).
- **Instructors and testimonials**: placeholders only. Replace the names, roles and bios with real information. Do not present invented reviews, qualifications or statistics as real.

## 7. Customise the design

- **Colours and shadows**: the `:root` block at the top of `assets/css/style.css`. Primary black is `--navy`, accent orange is `--blue` (names kept from the first version).
- **Components** (buttons, cards, chips): `assets/css/style.css`, section 2.
- **Road animation layout**: the `ROAD_LAYOUTS` object in `assets/js/road-animation.js` (road shape, width, motorcycle size, step positions).
- **Typography**: the Google Fonts link in each page's `<head>` (Plus Jakarta Sans).

## 8. How the road animation works

`assets/js/road-animation.js`:

1. **Scroll progress**: the position of the `#journey` section in the viewport is converted to 0–1. This works in both scroll directions.
2. **Smoothing**: the displayed progress eases toward the target inside `requestAnimationFrame`. The loop stops once the two values match.
3. **Road drawing**: the SVG asphalt path uses `stroke-dasharray` (set to the path length) and `stroke-dashoffset` (set to `length × (1 − progress)`). The dashed centre line is revealed the same way through an SVG `<mask>`.
4. **Motorcycle position**: `getPointAtLength(progress × totalLength)`.
5. **Motorcycle rotation**: the heading is `Math.atan2` of a point slightly ahead minus a point slightly behind. The bike rotates through each curve and reverses direction when scrolling up.
6. **Steps**: each journey step and road marker is highlighted when the bike reaches it.
7. **Responsive layouts**: desktop shows a large road beside the steps. Mobile and tablet show a narrow road column beside the steps, and the road never overlaps the text.
8. **Reduced motion**: when `prefers-reduced-motion` is set, no scroll listeners are attached. The full road and a static motorcycle are shown.

## 9. Deploy on Cloudflare Pages

This is a static site with no build step required, so deployment is simple.

1. Push the project to a GitHub or GitLab repository. If you switch to the built CSS (section 2), commit the generated `assets/css/tailwind.css` as well.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**, and select the repository.
3. Use these build settings:
   - **Framework preset**: None
   - **Build command**: *(leave empty, or `npm run build:css` if you prefer to build on deploy)*
   - **Build output directory**: `/` (the project root)
4. Click **Save and Deploy**. Cloudflare gives you a `*.pages.dev` URL.
5. Optional: under **Custom domains**, add your own domain.

If you use the CDN script in the HTML (the default), no build is needed at all. If you switch to `tailwind.css`, either commit the generated file or set the build command to `npm run build:css` and the output directory to `/`. Node 18 or newer is recommended for the build.

## 10. Testing checklist

- All five pages load, and navigation works between them.
- Mobile menu opens and closes (button, links, Escape key).
- Packages: Bike / Scooter and Car each show only their packages. Switching categories does not reload the page.
- "I'm Interested" opens WhatsApp with the correct package name.
- Contact form: required fields, phone format, and message content are validated. The WhatsApp message contains all entered details.
- Gallery: all photos and videos show in one grid. The lightbox opens, moves with buttons and arrow keys, and closes with the close button or Escape. Closing stops a playing video.
- Home slider: the Watch video button under the slider loads the YouTube video; the slider stops auto-advancing while it plays. Opened as a file, the player area explains how to run the site (start-website.bat).
- The journey road draws as you scroll and reverses when you scroll up. The motorcycle rotates on curves. It also works on mobile.
- With "Reduce motion" enabled in the operating system, the page shows static content.
- The browser console shows no errors.

## Notes

- Placeholder content is clearly labelled. Replace it before publishing.
- Do not add prices, reviews, achievements or qualifications unless they are confirmed.
- Instructor portraits and any other photos you have not added yet show labelled placeholders. See `assets/images/README.md`.
#   d h a l p a d r i v i n g  
 #   d h a l p a d r i v i n g  
 # dhalpadriving
