# TouchMem Project Website

Official project website for **TouchMem: Improving Embodied Coding Agents with Tactile Memory**.

- **Project Page:** https://flyingc2004.github.io/TouchMem/
- **Paper (PDF):** https://arxiv.org/pdf/2612.01109
- **arXiv:** https://arxiv.org/abs/2612.01109
- **Code Repository:** https://github.com/FVL-Repo/TouchMem

---

## Repository Structure

```text
.
├── index.html                 # Main static project page
├── styles.css                 # Page layout, responsive grids, bar charts, and typography
├── site.js                    # Sticky nav scroll-spy, video autoplay/toggle, slot loader, BibTeX copy, figure zoom
└── assets/
    ├── favicon.svg
    ├── hero-cover.jpg         # Poster image for full overview video
    ├── social-preview.jpg     # OpenGraph / Twitter preview card (1200x630)
    ├── touchmem-demo.mp4      # Full 1:53 project overview video
    ├── figure-1.png           # Paper Figure 1 (Motivation & paradigm comparison)
    ├── figure-2.png           # Paper Figure 2 (TouchMem architecture loop)
    └── demos/
        ├── sources.json       # Provenance & clip metadata manifest
        ├── *.mp4              # Task demonstration & failure-analysis video clips
        └── *.jpg              # First-frame poster thumbnails
```

---

## Adding Task Videos from Another Server

The `#demos` section organizes all paper videos into five visual groups:
1. **Real-World Manipulation** (`2-column` grid — 2 clips live)
2. **TouchMem-Bench: Property & Composition** (`4-column` grid — 2 clips live, 2 slots reserved)
3. **TouchMem-Bench: Contact-Guided Manipulation** (`4-column` grid — 1 clip live, 3 slots reserved)
4. **Zero-Demo Cross-Benchmark Transfer** (`2-column` grid — 1 clip live, 1 slot reserved)
5. **Failure Analysis (Baseline & Ablation)** (`2-column` grid — 2 clips live)

### Video Slot File Mapping

| Group | Task | Target Video Path | Current Status |
| :--- | :--- | :--- | :--- |
| Real-World | Bulb Tightening | `assets/demos/real-bulb.mp4` | Live |
| Real-World | Weight Sorting | `assets/demos/real-weight.mp4` | Live |
| Property & Composition | Weight Sorting | `assets/demos/sim-weight.mp4` | Live |
| Property & Composition | Roughness Ranking | `assets/demos/sim-roughness.mp4` | Reserved slot |
| Property & Composition | Hardness Classification | `assets/demos/sim-hardness.mp4` | Live |
| Property & Composition | Compositional Matching | `assets/demos/sim-compositional.mp4` | Reserved slot |
| Contact-Guided | Bulb Tightening | `assets/demos/sim-bulb.mp4` | Live |
| Contact-Guided | Piano Playing | `assets/demos/sim-piano.mp4` | Reserved slot |
| Contact-Guided | Blind Retrieval | `assets/demos/sim-blind.mp4` | Reserved slot |
| Contact-Guided | Strap Pulling | `assets/demos/sim-strap.mp4` | Reserved slot |
| Zero-Demo Transfer | Can Select | `assets/demos/can-select.mp4` | Live |
| Zero-Demo Transfer | Lift Can | `assets/demos/lift-can.mp4` | Reserved slot |
| Failure Analysis | Bulb Fracture (`SkillOpt`) | `assets/demos/skillopt-bulb-fracture.mp4` | Live |
| Failure Analysis | Transfer Collision (Uncurated) | `assets/demos/full-library-transfer-failure.mp4` | Live |

The Weight Sorting and Hardness Classification clips are successful CC-pilot observation recordings (seeds 44001 and 44004). All 9 and 11 recorded frames are retained, respectively, with slower playback and no motion interpolation; they are not continuous physics-rate recordings. Full provenance is in `assets/demos/sources.json`.

### How to Activate Newly Uploaded Videos

1. Copy your encoded `.mp4` files into `assets/demos/` using the filenames in the table above.
2. Open `site.js` and uncomment the corresponding path(s) inside `UPLOADED_SLOT_VIDEOS` at the top of the file:
   ```js
   const UPLOADED_SLOT_VIDEOS = new Set([
     'assets/demos/sim-weight.mp4',
     'assets/demos/sim-piano.mp4',
     // ...
   ]);
   ```
   The corresponding placeholder card(s) will automatically switch to interactive, viewport-autoplaying `<video>` cards.

### Recommended `ffmpeg` Encoding (Matches Existing Clips)

```bash
ffmpeg -i input.mp4 \
  -vf "scale=960:540:force_original_aspect_ratio=decrease,pad=960:540:(ow-iw)/2:(oh-ih)/2" \
  -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p \
  -an -movflags +faststart \
  assets/demos/sim-piano.mp4
```

---

## Local Preview

No build step or external dependencies are required. Serve the static directory locally:

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/` in your browser.

---

## Citation

```bibtex
@misc{li2026touchmem,
  title         = {{TouchMem}: Improving Embodied Coding Agents with Tactile Memory},
  author        = {Jizhong Li and Mufan Shi and Nan Min and DaLi Zhou and
                   Shunlin Lu and Ziyi Ye and Zuxuan Wu and Yu-Gang Jiang},
  year          = {2026},
  eprint        = {2612.01109},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://arxiv.org/abs/2612.01109}
}
```
