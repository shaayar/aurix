# AURIX - Music Player Application

A modern, feature-rich music player application built with React, Vite, and Tailwind CSS.

## 🎵 Features

- **Modern UI/UX** with responsive design
- **Redux State Management** for complex application state
- **React Router** for seamless navigation
- **Tailwind CSS** for utility-first styling
- **Custom Theme System** with onyx color palette
- **Search Functionality** with keyboard shortcuts
- **Mobile-First Design** with off-canvas navigation

## 🛠 Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Header.jsx      # Main navigation header
├── pages/              # Page components
│   ├── Home.jsx        # Home page with greeting
│   ├── Browse.jsx      # Music discovery page
│   ├── Library.jsx      # User's music library
│   ├── Player.jsx       # Music player interface
│   ├── Account.jsx      # User profile page
│   └── Demo.jsx        # Demo/showcase page
├── redux/              # Redux store and state management
│   ├── store.js         # Main store configuration
│   ├── hooks.js         # Custom Redux hooks
│   └── slices/          # Redux slices
│       ├── userSlice.js     # User authentication & preferences
│       ├── musicSlice.js    # Playback & music data
│       ├── playlistSlice.js # Playlist management
│       └── uiSlice.js       # UI state management
├── App.jsx              # Main app component with routing
├── App.css              # Global styles and theme
└── main.jsx             # App entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Music_Player

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# The app will be available at:
# http://localhost:5173
```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 🎨 Theme & Styling

The application uses a custom onyx color theme defined in `App.css`:

- **Primary Colors**: Blue variants for interactive elements
- **Secondary Colors**: Blue variants for secondary elements  
- **Tertiary Colors**: Blue variants for accents
- **Neutral Colors**: Gray scale for text and backgrounds

### Custom CSS Variables

```css
:root {
  --color-onyx-50: #f1f1f3;
  /* ... up to --color-onyx-950: #101013 */
}
```

## 🎵 Redux Architecture

The application uses Redux Toolkit with four main slices:

### User Slice
- Authentication state
- User profile data
- User preferences (theme, language, autoplay, quality)

### Music Slice
- Current song and playback state
- Queue management with shuffle/repeat
- Favorites and recently played
- Volume and progress controls

### Playlist Slice
- User playlists CRUD operations
- Song management within playlists
- Playlist sharing controls

### UI Slice
- Theme and sidebar state
- Modal and notification management
- Search functionality
- Loading and error states

## 🎹 Custom Hooks

Custom Redux hooks are provided in `redux/hooks.js`:

```javascript
import { useMusic, useAuth, usePlaylistActions } from './redux/hooks';

// Use in components
const { isPlaying, currentSong } = useMusic();
const { isAuthenticated } = useAuth();
const { createPlaylist } = usePlaylistActions();
```

## 🌐 Routing

The application uses React Router with the following routes:

- `/` - Home page
- `/home` - Home page
- `/browse` - Music discovery
- `/library` - User's library
- `/account` - User profile
- `/demo` - Demo/showcase page

## 📱 Responsive Design

- **Mobile**: Off-canvas navigation, simplified search
- **Tablet**: Optimized layouts with proper spacing
- **Desktop**: Full-featured interface with all controls

## ⌨️ Keyboard Shortcuts

- `/` - Focus search input (when not already focused)
- `Enter` - Execute search from input field

## 🔧 Configuration

### Vite Configuration

The `vite.config.js` includes:
- React plugin
- Tailwind CSS plugin
- Allowed hosts for development

### Development Server

The development server is configured to accept connections from:
- `localhost`
- `127.0.0.1`

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
