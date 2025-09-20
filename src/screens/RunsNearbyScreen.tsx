import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRuns } from '../context/RunContext';
import { Run } from '../types';
import MapView, { Marker, Polyline } from 'react-native-maps';

const RunsNearbyScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { runs } = useRuns();

  const renderRunItem = ({ item }: { item: Run }) => (
    <TouchableOpacity
      style={styles.runItem}
      onPress={() => navigation.navigate('RunDetails', { run: item })}
    >
      <View style={styles.runHeader}>
        <Text style={styles.runTime}>{new Date(item.time).toLocaleString()}</Text>
        <Text style={styles.runLocation}>{item.location}</Text>
      </View>
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: item.route[0]?.latitude || 0,
            longitude: item.route[0]?.longitude || 0,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          scrollEnabled={false}
          zoomEnabled={false}
        >
          <Polyline
            coordinates={item.route}
            strokeColor="#007AFF"
            strokeWidth={3}
          />
          {item.route.map((point, index) => (
            <Marker
              key={index}
              coordinate={point}
              title={index === 0 ? 'Start' : index === item.route.length - 1 ? 'End' : ''}
            />
          ))}
        </MapView>
      </View>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.user.name}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Runs Nearby</Text>
      <FlatList
        data={runs}
        renderItem={renderRunItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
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
  list: {
    padding: 16,
  },
  runItem: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  runHeader: {
    marginBottom: 12,
  },
  runTime: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  runLocation: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  mapContainer: {
    height: 150,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  map: {
    flex: 1,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    fontSize: 14,
    color: '#666',
  },
});

export default RunsNearbyScreen;
