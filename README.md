# StrideTogether

A React Native mobile app that allows runners to share their runs and connect with others nearby.

## Features

- **Create Run**: Share your running route with time and location
- **Runs Nearby**: Browse runs shared by other users
- **Run Details**: View detailed information about a specific run
- **Request to Join**: Send a request to join someone's run

## Tech Stack

- Expo (latest SDK, managed workflow)
- TypeScript
- React Navigation (stack + bottom tabs)
- React Native Maps
- AsyncStorage (for local data storage)
- Expo Location (for getting current position)

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app on your mobile device

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd StrideTogether
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open the Expo Go app on your mobile device and scan the QR code to run the app.

## Project Structure

```
src/
├── components/          # Reusable components
├── context/            # React Context for state management
│   └── RunContext.tsx
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx
├── screens/           # Screen components
│   ├── RunsNearbyScreen.tsx
│   ├── CreateRunScreen.tsx
│   └── RunDetailsScreen.tsx
└── types/             # TypeScript type definitions
    └── index.ts
```

## Usage

1. **Create a Run**:
   - Tap on the "Create Run" tab
   - Enter the run time and location
   - Tap on the map to add route points
   - Tap "Share Run" to save your run

2. **Browse Runs**:
   - Tap on the "Runs Nearby" tab
   - Scroll through the list of shared runs
   - Tap on a run to view details

3. **View Run Details**:
   - Tap on any run from the list
   - View the run's time, location, and route on the map
   - Tap "Request to Join" to send a join request

## Notes

- The app currently uses local storage (AsyncStorage) for data persistence
- Location permission is required to create runs
- The app includes dummy data for demonstration purposes
- No backend integration is implemented yet

## Future Enhancements

- Backend integration for real-time data
- User authentication and profiles
- Push notifications for run requests
- Social features (comments, likes, etc.)
- Run history and statistics
