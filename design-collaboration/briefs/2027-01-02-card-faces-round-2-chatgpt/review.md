# Cosmos card faces — round 2

**Draft for John.** Eight requested faces only, plus lettering-free variants. The approved Galileo front appears only in the three-set comparison, unchanged.

## Results at finished size

| Acceptance check | Result | Evidence |
|---|---|---|
| 1. 940 × 1316 and same pack outline | PASS | All sixteen production PNGs were read back. Each matches every one of the 1,237,040 alpha pixels in opening-v4/card-front-blank.png: zero differences. Each lettering-free image differs from its lettered counterpart only in visible text pixels. |
| 2. Three rocketry fronts form one continuous line | PASS | One global cubic path is clipped to each inner border. The centre at the first seam (global x=940) is y=626.839; at the second seam (x=1880) it is y=615.757. At x=64 and 876 of each finished card, the measured dark-line pixel centre differs from the mathematical curve by at most 0.85 px. Line and slope are continuous across both seams; the border conceals the gap. The path is in route-geometry.json. |
| 3. Exact copy | PASS | Exact UTF-8 text layers were compared with the brief, including both ellipses, added curly quotation marks on Galileo, comma in 384,400 km, middle dot and punctuation on Apollo's date. No additional words on the faces. The Apollo date wraps to two lines without changes to the text. |
| 4. Read at 350 px; recognise craft | PASS (visual check) | Actual 350 × 490 renders inspected. Quote type: 64 px master = 23.83 px at phone size; contrast 11.35:1 lower bound against the blank quote field. Rocket title 63 px = 23.46 px; distance 52 px = 19.36 px; Apollo date 39 px = 14.52 px. The credits are intentionally smaller. Sputnik's sphere+four long antenna rods and Vostok's sphere+equipment module are identifiable. The artwork is reference-based rendering, not a photograph or an engineering-certified model; see references below. |
| 5. Three sets distinct in monochrome | PASS (visual) | Three sets shown together in the 350 px grayscale comparison: portrait on dark field, pale steel flight-history plate, circular photo in dark field. No colour discrimination required. |
| 6. Shared border lines align | PASS | Same approved vector path and coordinates, including outer rim, curved inset and four corner ornaments. Stroke-coverage alpha masks for gold, steel and blue: zero mismatching pixels. The Galileo back's visible lettering-free pixels are identical to the previous approved blank back. |
| 7. Two Iconic fronts match except photo/name/year | PASS | Identical circular aperture: centre (470,550), diameter 700 px, same fine blue rings and tick marks. Compared the lettering-free master faces outside the circle: zero pixel differences. Same title, name and year styles and baseline positions. |

The two greyscale source photos were directly resampled and circular-masked (not generated). In each circular interior, 363,176 checked pixels match the source resize exactly, zero differences. The Earthrise colour back is a proportional full-height crop of the original square photo, including Earth and the complete visible lunar horizon across the card. The photo fills the shaped inner border. In the 745,236 checked interior pixels it matches the source crop exactly. Apollo 11 uses the complete supplied photo, uniformly resized; 659,244 interior pixels checked, zero differences outside the frame. The small NASA credit is the only text on the Earthrise reverse.

## Rocketry flight path

Ground y=905. Altitude height = 47 × log10(distance in metres).

| Front | Distance | Calculated anchor y (px) |
|---|---|---:|
| 1957 | 939 km | 624.2847 |
| 1961 | 327 km | 645.8163 |
| 1969 | 384,400 km | 501.5152 |

These heights are for the path (spacecraft size is intentionally illustrative, not to scale). Sputnik and Vostok are centred on the line at their body/capsule anchors. On the Moon, the white-edged foreground approach stops at the landing marker, approximately at the projected site at 0.674°N, 23.473°E on the near-side full-disc photo; the underlying historical route resumes beyond the lunar limb towards Voyager, as in Claude's mock-up. It does not continue across the Moon's surface beyond the landing marker. The path geometry uses the preceding 1944 and following 1977 anchors so the next cards can continue from the same coordinates. The date/distance facts and source scale come from Claude's README.

## Craft references checked

- Sputnik 1: [NASA historical photograph and article](https://www.nasa.gov/image-article/sputnik-1/); [Museum of Flight replica photograph](https://commons.wikimedia.org/wiki/File:Sputnik1MoFS.JPG); [NASA-derived replica image](https://commons.wikimedia.org/wiki/File:Sputnik_1_satellite_replica.png). Original reference-based studio render; polished spherical body, equatorial seam, four long rearward whip antennas. No extra panels or rocket parts.
- Vostok 1: [Tsiolkovsky Museum full-size replica photograph, Stolbovsky, CC BY 4.0](https://commons.wikimedia.org/wiki/File:Vostok-1_Spacecraft_01.jpg); [Technik Museum Speyer reference](https://www.speyer.technik-museum.de/en/discover/exhibits/vostok-1-spaceship/); [Speyer replica photo](https://commons.wikimedia.org/wiki/File:Vostok_spacecraft_replica.jpg); [Gagarin's actual recovered capsule, SiefkinDR](https://commons.wikimedia.org/wiki/File:Gagarin_Capsule.jpg); [side-view spacecraft diagram, Reubenbarton](https://commons.wikimedia.org/wiki/File:Vostok_spacecraft_diagram.png). Original reference-based studio render. The spherical 2.3 m reentry capsule, tapered 2.43 m equipment module, band of tanks, antennas and closed hatch with small porthole were visually cross-checked. Individual fasteners and finer surface details are illustrative; do not use as a precision engineering diagram.
- Moon: NASA full-disc photograph from Claude's folder, GSFC_20171208_Archive_e001861; [NASA Apollo 11 mission summary and landing coordinates](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html).
- Apollo 11 & Earthrise photographs: supplied repository images, NASA.
- Pillars of Creation: supplied greyscale crop, NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer, A. Pagan (STScI).

## Design assessment

**Works:** The steel plate gives rocketry a clear identity even in black and white, while the shared corner engraving makes it part of the family. The spacecraft look like intricate historical objects rather than schematic icons. The panoramic flight line is more compelling than the previous X pattern. In the Iconic set the simple fine circular marks leave the photograph in charge, and the full-colour back creates a strong reveal. Galileo has substantially wider side margins (145 px minimum text edge vs 81 px previously) and the requested quotation marks, with no change to its blank treatment.

**Trade-offs:** The logarithmic scale deliberately leaves unused plate space above the early craft; filling that with decoration would undermine the distance story across eight cards. Sputnik's real antenna-to-body proportions mean its sphere is smaller than Vostok's in the same window, but the four rods are unmistakable. The Vostok and Sputnik rendered fine surface details are not a substitute for engineering drawings. The Earthrise back crops the left/right part of the square as required to fill the tall frame; both Earth and the horizon remain in view. The shared date line on Apollo needs two physical text lines to stay readable.

## Deliverables

Eight PNG masters, each with a corresponding `-blank.png` (lettering-free, including credit removed). The row and comparison sheets use actual 350 × 490 card renders. The existing Galileo front is used only for the comparison. No other card designs or project assets have been changed.
