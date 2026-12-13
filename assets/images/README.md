# Images for Dhalpa Driving Center

Photos live in this folder (`assets/images/`). To replace one, save the new photo over the old file using **the same file name**. It updates everywhere it is used.

If a file is missing, its area shows a labelled placeholder with the file name. A broken-image icon never appears.

## Photos currently in use

| File | Used on |
|---|---|
| `practice-ground-sunset.webp` | Home slider (video poster), About (practice area), Gallery |
| `car-cream-maruti.webp` | Home slider (car), Gallery |
| `bike-lesson-instructor.webp` | Home slider (bike), About (intro), Gallery |
| `scooter-red.webp` | Home slider (scooter), Gallery |
| `circle-track-riders.webp` | Home slider (practice ground), Gallery |
| `training-car-interior.webp` | Home (Why Choose Us), Gallery |
| `scooters-row.webp` | About (training vehicles), Gallery |
| `riders-cones-track.webp` | Gallery |
| `car-white-maruti.webp` | Gallery |
| `stop-ramp-track.webp` | Gallery |
| `logo.png` | Logo in the header and footer |

## Adding more photos

1. Save the photo here (WebP or JPG, ideally under 300 KB; compress at squoosh.app).
2. Add one line to `GALLERY_ITEMS` in `assets/js/gallery.js`:
   `{ type: 'photo', filename: 'my-photo.webp', ratio: '3/4', alt: 'What the photo shows', caption: 'Short label' },`
   Use `ratio: '3/4'` for upright photos and `'4/3'` for wide photos so nothing is cropped.

## Tips

- Write a real description in `alt` for every photo. Screen readers read it out.
- The slider crops photos to 4:3. `focus` in `HERO_SLIDES` (for example `'center 72%'`) chooses which part stays visible.
