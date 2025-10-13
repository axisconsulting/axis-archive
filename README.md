# Axis Consulting Website Archive
This repository contains the archived version of the SFU Axis Consulting website. This React-based web application serves as a digital presence for Axis Consulting, showcasing their services, team, clients, and resources.

## Repository Contents
This project is a React web application that includes:

### 📁 Project Structure
- **`src/Pages/`** - Main application pages:
  - `Home.js` - Landing page
  - `About.js` - About Axis Consulting
  - `Clients.js` - Client showcase and testimonials
  - `GetInvolved.js` - Information on joining or partnering
  - `Resources.js` - Resources and materials
  
- **`src/Components/`** - Reusable React components:
  - `Navbar.js` & `Footer.js` - Navigation and footer components
  - `TeamCard.js` & `PersonCard.js` - Team member display components
  - `ImageContainer.js` & related - Image and content display components
  - `AnimatedRoutes.js` - Handles page transitions with animations

- **`src/assets/images/`** - Static assets including:
  - Team member photos
  - Client logos
  - Brand assets and graphics
  - Program and service imagery

### 🛠️ Tech Stack
- **Frontend Framework**: React 18.3.1
- **Routing**: React Router DOM 6.23.1
- **Styling**: Tailwind CSS 3.4.3
- **Animations**: Framer Motion 11.3.30 & AOS (Animate on Scroll) 2.3.4
- **Icons**: React Icons 5.4.0
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js 
- npm or yarn package manager

### Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/SFU-Axis-Consulting/axis-archive.git
   cd axis-archive
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The application will open at [http://localhost:3000](http://localhost:3000)

### Available Scripts
- **`npm start`** or **`npm run dev`** - Runs the app in development mode
- **`npm test`** - Launches the test runner
- **`npm run build`** - Builds the app for production
- **`npm run eject`** - Ejects from Create React App (⚠️ irreversible)

## Development Information

### Styling
The project uses Tailwind CSS with custom color extensions defined in `tailwind.config.js`:
- Primary blue: `#366CFF`
- Gray tones: `#939393` and `#1A1A1A`

### Animations
- **Framer Motion**: Used for page transitions and component animations
- **AOS (Animate on Scroll)**: Provides scroll-triggered animations throughout the site

### Routing
The application uses React Router for client-side routing with animated transitions between pages.

## Project History & Context
- This is an archived version of the Axis Consulting website using NextJS
- New version exists within `axis-frontend` repo

## Contact
For questions about this archived codebase:
- Contact: Jai Malhi - Director of Web Development (2025/2026)
- [Axis Instagram](https://www.instagram.com/sfuaxisconsulting/)

---

*This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).*
