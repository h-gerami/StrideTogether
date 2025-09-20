import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Run, CreateRunData } from '../types';

interface RunContextType {
  runs: Run[];
  addRun: (runData: CreateRunData) => void;
  requestToJoin: (runId: string) => void;
}

const RunContext = createContext<RunContextType | undefined>(undefined);

export const useRuns = () => {
  const context = useContext(RunContext);
  if (!context) {
    throw new Error('useRuns must be used within a RunProvider');
  }
  return context;
};

export const RunProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [runs, setRuns] = useState<Run[]>([]);

  // Load runs from AsyncStorage on mount
  useEffect(() => {
    loadRuns();
  }, []);

  const loadRuns = async () => {
    try {
      const storedRuns = await AsyncStorage.getItem('runs');
      if (storedRuns) {
        setRuns(JSON.parse(storedRuns));
      } else {
        // Seed with dummy data
        const dummyRuns: Run[] = [
          {
            id: '1',
            time: '2024-01-15T08:00:00Z',
            location: 'Central Park, NYC',
            route: [
              { latitude: 40.7829, longitude: -73.9654 },
              { latitude: 40.7841, longitude: -73.9652 },
              { latitude: 40.7853, longitude: -73.9650 },
            ],
            user: {
              name: 'Alex Johnson',
              profilePicture: 'https://via.placeholder.com/50',
            },
            createdAt: new Date('2024-01-15T08:00:00Z'),
          },
          {
            id: '2',
            time: '2024-01-15T18:30:00Z',
            location: 'Golden Gate Park, SF',
            route: [
              { latitude: 37.7694, longitude: -122.4862 },
              { latitude: 37.7706, longitude: -122.4850 },
              { latitude: 37.7718, longitude: -122.4838 },
            ],
            user: {
              name: 'Sarah Chen',
              profilePicture: 'https://via.placeholder.com/50',
            },
            createdAt: new Date('2024-01-15T18:30:00Z'),
          },
        ];
        setRuns(dummyRuns);
        await AsyncStorage.setItem('runs', JSON.stringify(dummyRuns));
      }
    } catch (error) {
      console.error('Error loading runs:', error);
    }
  };

  const addRun = async (runData: CreateRunData) => {
    const newRun: Run = {
      id: Date.now().toString(),
      ...runData,
      user: {
        name: 'You',
        profilePicture: 'https://via.placeholder.com/50',
      },
      createdAt: new Date(),
    };

    const updatedRuns = [newRun, ...runs];
    setRuns(updatedRuns);
    await AsyncStorage.setItem('runs', JSON.stringify(updatedRuns));
  };

  const requestToJoin = (runId: string) => {
    // For now, just show an alert
    alert('Request sent!');
  };

  return (
    <RunContext.Provider value={{ runs, addRun, requestToJoin }}>
      {children}
    </RunContext.Provider>
  );
};
