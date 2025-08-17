import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Button,
  SafeAreaView,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

import Header from '../components/Header';
import AddReminderModal from '../components/AddReminderModal';
import ReminderList from '../components/ReminderList';
import TimerModal from '../components/TimeModal'

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function HomeScreen() {
  const [reminders, setReminders] = useState([]);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isTimerVisible, setTimerVisible] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);

  useEffect(() => {
    loadReminders();
    registerForPushNotificationsAsync();
  }, []);

  useEffect(() => {
    saveReminders();
  }, [reminders]);

  const registerForPushNotificationsAsync = async () => {
    let token;
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      Alert.alert('Failed to get push token for push notification!');
      return;
    }
    token = (await Notifications.getExpoPushTokenAsync()).data;
    return token;
  };

  const scheduleNotification = async (reminder) => {
    if (reminder.notificationsEnabled) {
      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Reminder!",
          body: reminder.text,
        },
        trigger: { date: reminder.date },
      });
      return identifier;
    }
    return null;
  };

  const cancelNotification = async (notificationId) => {
    if (notificationId) {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    }
  };

  const loadReminders = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('@reminders');
      if (jsonValue !== null) {
        const loadedReminders = JSON.parse(jsonValue).map(r => ({...r, date: new Date(r.date)}));
        setReminders(loadedReminders);
      }
    } catch (e) {
      console.error("Failed to load reminders.");
    }
  };

  const saveReminders = async () => {
    try {
      const jsonValue = JSON.stringify(reminders);
      await AsyncStorage.setItem('@reminders', jsonValue);
    } catch (e) {
      console.error("Failed to save reminders.");
    }
  };

  const handleAddOrUpdateReminder = async (text, date, category) => {
    if (editingReminder) {
      // Update
      await cancelNotification(editingReminder.notificationId);
      const notificationId = await scheduleNotification({ text, date, notificationsEnabled: editingReminder.notificationsEnabled });
      setReminders(currentReminders =>
        currentReminders.map(r =>
          r.id === editingReminder.id ? { ...r, text, date, category, notificationId } : r
        )
      );
      setEditingReminder(null);
    } else {
      // Add
      const newReminder = {
        id: Math.random().toString(),
        text: text,
        date: date,
        category: category,
        notificationsEnabled: true,
        notificationId: null,
      };
      const notificationId = await scheduleNotification(newReminder);
      newReminder.notificationId = notificationId;
      setReminders(currentReminders => [...currentReminders, newReminder]);
    }
    setModalVisible(false);
  };

  const removeReminder = async (id) => {
    const reminderToRemove = reminders.find(r => r.id === id);
    if (reminderToRemove) {
      await cancelNotification(reminderToRemove.notificationId);
    }
    setReminders(currentReminders =>
      currentReminders.filter(reminder => reminder.id !== id)
    );
  };

  const toggleNotification = async (id) => {
    let updatedReminder;
    const newReminders = reminders.map(reminder => {
      if (reminder.id === id) {
        updatedReminder = { ...reminder, notificationsEnabled: !reminder.notificationsEnabled };
        return updatedReminder;
      }
      return reminder;
    });

    if (updatedReminder) {
      if (!updatedReminder.notificationsEnabled) {
        await cancelNotification(updatedReminder.notificationId);
        updatedReminder.notificationId = null;
      } else {
        const notificationId = await scheduleNotification(updatedReminder);
        updatedReminder.notificationId = notificationId;
      }
    }

    setReminders(newReminders);
  };


  const handleEdit = (reminder) => {
    setEditingReminder(reminder);
    setModalVisible(true);
  };

  const sortedReminders = useMemo(() => {
    return [...reminders].sort((a, b) => a.date - b.date);
  }, [reminders]);

  return (
    <SafeAreaView style={styles.container}>
      <AddReminderModal
        visible={isModalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingReminder(null);
        }}
        onAddReminder={handleAddOrUpdateReminder}
        editingReminder={editingReminder}
      />

      <TimerModal
        visible={isTimerVisible}
        onClose={() => setTimerVisible(false)}
      />

      <Header />

      <View style={styles.buttonContainer}>
        <Button title="Add New Reminder" onPress={() => setModalVisible(true)} color="#007AFF" />
        <View style={styles.spacer} />
        <Button title="Timer" onPress={() => setTimerVisible(true)} color="#FF9500" />
      </View>

      <ReminderList
        reminders={sortedReminders}
        onDelete={removeReminder}
        onToggleNotifications={toggleNotification}
        onEdit={handleEdit}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  spacer: {
    width: 10,
  },
});