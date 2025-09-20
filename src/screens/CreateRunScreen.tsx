import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Polyline } from 'react-native-maps';
import * as Location from 'expo-location';
import { useRuns } from '../context/RunContext';
import { CreateRunData } from '../types';

const CreateRunScreen: React.FC = () => {
  const { addRun } = useRuns();
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [route, setRoute] = useState<{ latitude: number; longitude: number }[]>([]);
  const [currentLocation, setCurrentLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  React.useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required to create a run.');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setCurrentLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    } catch (error) {
      console.error('Error getting location:', error);
    }
  };

  const handleMapPress = (event: any) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setRoute([...route, { latitude, longitude }]);
  };

  const handleShareRun = () => {
    if (!time || !location || route.length === 0) {
      Alert.alert('Missing Information', 'Please fill in all fields and add at least one point to the route.');
      return;
    }

    const runData: CreateRunData = {
      time,
      location,
      route,
    };

    addRun(runData);
    Alert.alert('Success', 'Your run has been shared!');
    
    // Reset form
    setTime('');
    setLocation('');
    setRoute([]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Create Run</Text>
      
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Run time (e.g., 8:00 AM)"
          value={time}
          onChangeText={setTime}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Location (e.g., Central Park)"
          value={location}
          onChangeText={setLocation}
        />
        
        <Text style={styles.mapLabel}>Tap on the map to add route points</Text>
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: currentLocation?.latitude || 40.7829,
              longitude: currentLocation?.longitude || -73.9654,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            onPress={handleMapPress}
          >
            {route.map((point, index) => (
              <Marker
                key={index}
                coordinate={point}
                title={index === 0 ? 'Start' : index === route.length - 1 ? 'End' : ''}
              />
            ))}
            {route.length > 1 && (
              <Polyline
                coordinates={route}
                strokeColor="#007AFF"
                strokeWidth={3}
              />
            )}
          </MapView>
        </View>
        
        <TouchableOpacity style={styles.shareButton} onPress={handleShareRun}>
          <Text style={styles.shareButtonText}>Share Run</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    margin: 16,
    color: '#000',
  },
  form: {
    flex: 1,
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  mapLabel: {
    fontSize: 16,
    marginBottom: 8,
    color: '#666',
  },
  mapContainer: {
    height: 300,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 24,
  },
  map: {
    flex: 1,
  },
  shareButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CreateRunScreen;
