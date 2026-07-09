# Nexus: The Intelligent Spatial Workspace

![Nexus Banner](https://img.shields.io/badge/Nexus-Spatial%20Workspace-5c6cfa?style=for-the-badge)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)

Nexus is an infinite-canvas collaboration tool for product teams, bridging the gap between abstract thought (whiteboarding/UX research) and concrete implementation (live code/database schemas). It combines **High-End Full-Stack Engineering** with **PhD-Level UI/UX Design**.

## ✨ Features

*   **Zero-Clutter Spatial Interface**: Navigate a seamlessly infinite canvas using semantic zooming.
*   **Physics-Based Micro-Interactions**: Powered by Framer Motion, elements don't just snap; they magnetically glide into place.
*   **Cognitive Load Reduction**: "Focus Bubbles" isolate your active task by automatically dimming and blurring the background (Glassmorphism).
*   **Peer-to-Peer CRDT Multiplayer**: Built on top of `Yjs` and `y-webrtc`, Nexus supports serverless, real-time multiplayer synchronization right out of the box. No backend required.

## 🚀 Tech Stack

*   **Frontend**: React 18, Vite, TypeScript
*   **Canvas Engine**: ReactFlow
*   **Animations**: Framer Motion
*   **State Management**: Zustand
*   **CRDT/Multiplayer**: Yjs + y-webrtc
*   **Styling**: Pure CSS with advanced Custom Properties (No Tailwind)

## 📦 Quick Start

### Prerequisites
*   Node.js (v18 or higher)
*   npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/nexus.git
   cd nexus
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`. Open the same link in a second browser window to see the WebRTC multiplayer CRDT engine in action!

## 🧠 Architecture Overview

### Why CRDTs?
Traditional state management fails in distributed, real-time collaboration. By using Conflict-free Replicated Data Types (CRDTs) via `Yjs`, Nexus ensures that multiple users can edit the spatial graph concurrently without locking or server-side merge conflicts. `Zustand` orchestrates this by subscribing to `Yjs` observers and triggering efficient React re-renders.

### Glassmorphism & UI
We purposely avoided heavy UI libraries to maintain complete control over the render cycle and aesthetic. The Glassmorphic panels are built utilizing hardware-accelerated CSS `backdrop-filter` and carefully managed alpha channels.

## 🤝 Contributing
We welcome contributions from High-End Full-Stack engineers and UX Visionaries! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
