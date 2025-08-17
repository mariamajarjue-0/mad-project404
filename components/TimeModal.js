import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';


export default function TimerModal({ visible, onClose }) {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [inputMinutes, setInputMinutes] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isRunning) {
        setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const handleStart = () => {
    const minutes = parseInt(inputMinutes);
    if (!isNaN(minutes) && minutes > 0) {
      setSecondsLeft(minutes * 60);
      setIsRunning(true);
    }
  };
  
  const handlePause = () => {
    setIsRunning(false);
  };

  const handleResume = () => {
    setIsRunning(true);
  }

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(0);
    setInputMinutes('');
  };

  const formatTime = () => {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close-circle-outline" size={32} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>Study Timer</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter minutes"
          keyboardType="numeric"
          value={inputMinutes}
          onChangeText={setInputMinutes}
        />
        <View style={styles.buttonRow}>
          {!isRunning && secondsLeft === 0 && <Button title="Start" onPress={handleStart} color="#007AFF" />}
          {isRunning && <Button title="Pause" onPress={handlePause} color="#FF9500" />}
          {!isRunning && secondsLeft > 0 && <Button title="Resume" onPress={handleResume} color="#34C759" />}
          <Button title="Reset" onPress={handleReset} color="red" />
        </View>
        <Text style={styles.timerText}>
          {formatTime()}
        </Text>
        <Text style={styles.statusText}>{isRunning ? "Focus Time!" : (secondsLeft === 0 ? "Set a timer to begin" : "Paused")}</Text>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  closeButton: {
      position: 'absolute',
      top: 50,
      right: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    width: '60%',
    textAlign: 'center',
    marginBottom: 20,
    borderRadius: 10,
    fontSize: 18,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 20,
  },
  timerText: {
    fontSize: 60,
    fontWeight: 'bold',
    marginBottom: 10,
    fontVariant: ['tabular-nums']
  },
  statusText: {
      fontSize: 18,
      color: '#666',
  }
});