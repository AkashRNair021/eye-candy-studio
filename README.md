# Eye Candy Studio — 3D Chrome & Optical Engine

A browser-native reconstruction of Exposure Software's legendary Eye Candy procedural chrome, bevel, and equirectangular optical reflection engine.

![Eye Candy Studio](https://raw.githubusercontent.com/thir3tythree/eye/main/public/preview.png)

## Overview

Eye Candy Studio implements an optical rendering pipeline directly on HTML5 Canvas:
- **Continuous 2D Vector Distance Propagation**: 8-point Euclidean distance transform ($d = \sqrt{\Delta x^2 + \Delta y^2}$) eliminating stepped polygonal ridges.
- **Surface Normal Derivation**: 8-tap Sobel filter derivation with gradient-normalized surface vectors.
- **Equirectangular Polar Optics**: 3D ray reflection projection ($\theta = \text{atan2}(R_x, -R_z)$, $\phi = \arcsin(R_y)$) onto 46 spherical reflection textures.
- **57 Authentic Eye Candy Presets**: Reverse-engineered exact XML parameter presets across Bevel, Chrome, Glass, and Metal.
- **HiDPI Retina Output**: Real-time rendering with instant HiDPI PNG export.

## Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/eye-candy-studio.git
cd eye-candy-studio

# Start the local server
node server.js
```

Open your browser at:
- **Landing Page**: `http://localhost:3000/` or `http://localhost:3000/landing`
- **Studio Creative Suite**: `http://localhost:3000/studio`

## Creator

Created by [@thir3tythree](https://www.instagram.com/thir3tythree/).
