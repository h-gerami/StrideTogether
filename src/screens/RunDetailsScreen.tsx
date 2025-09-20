import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useRuns } from '../context/RunContext';
import { Run } from '../types';

const RunDetailsScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const { requestToJoin } = useRuns();
  const { run }: { run: Run } = route.params;

  const handleRequestToJoin = () => {
    requestToJoin(run.id);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Run Details</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.runInfo}>
          <Text style={styles.runTime}>{new Date(run.time).toLocaleString()}</Text>
          <Text style={styles.runLocation}>{run.location}</Text>
          <Text style={styles.runUser}>by {run.user.name}</Text>
        </View>

        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: run.route[0]?.latitude || 0,
              longitude: run.route[0]?.longitude || 0,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            scrollEnabled={true}
            zoomEnabled={true}
          >
            <Polyline
              coordinates={run.route}
              strokeColor="#007AFF"
              strokeWidth={3}
            />
            {run.route.map((point, index) => (
              <Marker
                key={index}
                coordinate={point}
                title={index === 0 ? 'Start' : index === run.route.length - 1 ? 'End' : ''}
              />
            ))}
          </MapView>
        </View>

        <TouchableOpacity style={styles.joinButton} onPress={handleRequestToJoin}>
          <Text style={styles.joinButtonText}>Request to Join</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  runInfo: {
    marginBottom: 24,
  },
  runTime: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  runLocation: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  runUser: {
    fontSize: 14,
    color: '#999',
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
  joinButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default RunDetailsScreen;
