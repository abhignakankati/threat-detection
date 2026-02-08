# ATT&CK-D3FEND Smart Threat Detection & Defense Advisor

A cybersecurity platform that maps suspicious system behaviors to MITRE ATT&CK techniques and recommends defenses using MITRE D3FEND.

## Features

- **Threat Analysis Engine**: Real-time detection of 10+ attack patterns including Brute Force, SQL Injection, and C2.
- **MITRE Integration**: Maps attacks to ATT&CK techniques and suggests D3FEND countermeasures.
- **Interactive Dashboard**: Visualizes risk score, attack timelines, and active threats.
- **Defense Advisor**: Generates tailored defense strategies based on identified threats.
- **Attack Graph**: Visualizes attack chains and progression.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **State Management**: Zustand
- **Visualization**: Recharts, React Flow
- **Backend (Simulation)**: Firebase Firestore (Client SDK)

## Setup

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd threat_detection
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a project in [Firebase Console](https://console.firebase.google.com/).
   - Copy your web app configuration keys.
   - Update `src/lib/firebase.ts` or create a `.env` file (see `.env.example` if available).

4. **Run locally**
   ```bash
   npm run dev
   ```

## Usage

- **Simulate Attack**: On the dashboard, click "Simulate Attack" to generate random threat events and see the analysis engine in action.
- **View Details**: Click "Details" on any threat to see the full breakdown, evidence, and defense recommendations.
- **Defense Advisor**: Navigate to the "Defense Advisor" tab to plan your security strategy.

## License

MIT
