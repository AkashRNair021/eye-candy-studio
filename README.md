# ✨ Eye Candy Studio

A browser-based 3D chrome, bevel, and optical reflection engine inspired by classic graphics software.

Create stunning metallic typography, realistic bevels, glass effects, and reflective surfaces directly in your browser. No expensive graphics software or external dependencies required.

<p align="center">
  <a href="https://eye-candy-studio-puce.vercel.app">
    <strong>🚀 Launch Eye Candy Studio</strong>
  </a>
</p>

---

## 🎨 Overview

Eye Candy Studio brings classic Photoshop-style layer effects to the modern web.

Powered by a custom procedural rendering engine, it transforms text and transparent silhouettes into visually rich 3D surfaces using distance transforms, surface normal calculations, and environment reflections.

Whether you're creating chrome typography, metallic logos, glass lettering, or dimensional graphic elements, Eye Candy Studio provides a real-time creative workspace right in your browser.

---

## ✨ Features

### 🪞 Procedural 3D Rendering
- Real-time chrome and bevel generation.
- Continuous distance transform calculations.
- Surface normal estimation for realistic lighting.
- Advanced optical reflection effects.

### 🌅 Environment Reflection Maps
- 46 built-in spherical environment maps.
- Multiple reflection environments, including:
  - Metallic surfaces
  - Dramatic horizons
  - Sunset environments
  - Natural landscapes
- Realistic environment-based surface reflections.

### 🎛️ Preset Library
- 57 professionally designed presets.
- Multiple effect categories:
  - Chrome
  - Bevel
  - Glass
  - Metal
- Quickly experiment with different visual styles.

### 🔤 Custom Assets
- Import custom fonts: `.ttf`, `.otf`, `.woff`, `.fml`.
- Upload transparent PNG silhouettes.
- Create effects using custom typography and shapes.

### 📸 High-Resolution Export
- Export designs as PNG images.
- HiDPI / Retina-ready rendering.
- Transparent background support.
- Suitable for logos, typography, and graphic design projects.

---

## 🖥️ Live Demo

Experience Eye Candy Studio directly in your browser:

[**Open Eye Candy Studio →**](https://eye-candy-studio-puce.vercel.app/)

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Application structure |
| **CSS3** | Interface and styling |
| **Vanilla JavaScript** | Rendering logic and interactions |
| **HTML5 Canvas** | Graphics rendering |
| **Canvas 2D API** | Pixel manipulation and effects |
| **Node.js** | Native HTTP development server |

> **Zero external dependencies.** The application uses native browser technologies and a lightweight Node.js server.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or newer)
- A modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AkashRNair021/eye-candy-studio.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd eye-candy-studio
   ```

3. **Start the development server**
   ```bash
   node server.js
   ```

4. **Open the application**
   Visit the following address in your browser:
   ```
   http://localhost:3000
   ```

You're ready to create.

---

## 📂 Project Highlights

Eye Candy Studio combines native browser rendering capabilities with procedural graphics techniques to generate dimensional visual effects without relying on external graphics libraries.

Its rendering pipeline focuses on:
1. Generating source masks from text or imported silhouettes.
2. Calculating distance information across the source shape.
3. Deriving surface normals for lighting and dimensional effects.
4. Applying environment-based reflections and material properties.
5. Rendering the final composition onto the Canvas.
6. Exporting the result as a high-resolution PNG.

---

## 🌐 Deployment

The application can be hosted on platforms that support static web assets and/or Node.js applications.

The live version is available here:
[https://eye-candy-studio-puce.vercel.app](https://eye-candy-studio-puce.vercel.app)

---

## 👨‍💻 Creator

Built with curiosity and a passion for creative technology by:
[@thir3tythree](https://www.instagram.com/thir3tythree/)

<br />

<p align="center">
  <strong>Eye Candy Studio</strong><br />
  Turning ordinary shapes into extraordinary surfaces.<br /><br />
  <em>Made for creators. Built for the browser.</em>
</p>
