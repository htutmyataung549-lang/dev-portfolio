# Neon Purple Developer Portfolio

A modern, VS Code-inspired developer portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Features
- Modular component architecture (`Navbar`, `Hero`, `About`, `Projects`, `Skills`, `Certificates`, `Contact`, `AlertToast`, `Footer`)
- Interactive VS Code tab editor in the Hero section
- Paginated Projects showcase
- Verified Certificates showcase (CS50x, Linux Foundation LFS101, KodeKloud Git/Docker/Kubernetes/Jenkins Level 1)
- Web3Forms Contact Form with animated Toast Alerts

## Setup Instructions
1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Copy `.env.local.example` to `.env.local` and add your Web3Forms Access Key:
   ```bash
   cp .env.local.example .env.local
   ```
3. Run the development server:
   ```bash
   pnpm dev
   ```
