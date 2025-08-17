// components/Timer.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Timer({ initialSeconds }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft]);

  // Convert seconds → h:m:s
  const formatTime = (secs) => {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <View style={styles.timerContainer}>
      {secondsLeft > 0 ? (
        <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>
      ) : (
        <Text style={styles.finished}>⏰ Time’s up!</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  timerContainer: {
    padding: 10,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 15,
  },
  timerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  finished: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
