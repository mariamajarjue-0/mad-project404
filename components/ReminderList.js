import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import ReminderItem from './ReminderItem';

const ReminderList = ({ reminders, onDelete, onToggleNotifications, onEdit }) => {
  return (
    <View style={styles.listContainer}>
      <Text style={styles.listTitle}>Your Reminders</Text>
      <FlatList
        data={reminders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ReminderItem 
            item={item} 
            onDelete={onDelete} 
            onToggleNotifications={onToggleNotifications} 
            onEdit={onEdit}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No reminders yet. Add one to get started!</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
  },
  listTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    paddingTop: 20,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
    fontSize: 16,
  },
});

export default ReminderList;