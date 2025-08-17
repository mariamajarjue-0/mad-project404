import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Modal, Platform, TouchableOpacity, KeyboardAvoidingView } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';

const AddReminderModal = ({ visible, onClose, onAddReminder, editingReminder }) => {
  const [text, setText] = useState('');
  const [date, setDate] = useState(new Date());
  const [category, setCategory] = useState('Academic');
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState('date');

  useEffect(() => {
    if (editingReminder) {
      setText(editingReminder.text);
      setDate(new Date(editingReminder.date));
      setCategory(editingReminder.category);
    } else {
      setText('');
      setDate(new Date());
      setCategory('Academic');
    }
  }, [editingReminder, visible]);

  const handleAdd = () => {
    if (text.trim().length > 0) {
      onAddReminder(text, date, category);
    }
  };

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);
  };
  
  const showMode = (currentMode) => {
    setShowPicker(true);
    setPickerMode(currentMode);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>{editingReminder ? "Edit Reminder" : "Add New Reminder"}</Text>
          <TextInput
            placeholder="Enter reminder details"
            style={styles.input}
            onChangeText={setText}
            value={text}
          />
          
          <View style={styles.datePickerContainer}>
             <TouchableOpacity onPress={() => showMode('date')} style={styles.pickerButton}>
                  <Text>Date: {date.toLocaleDateString()}</Text>
             </TouchableOpacity>
              <TouchableOpacity onPress={() => showMode('time')} style={styles.pickerButton}>
                  <Text>Time: {date.toLocaleTimeString()}</Text>
             </TouchableOpacity>
          </View>

          {showPicker && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode={pickerMode}
              is24Hour={true}
              display="default"
              onChange={onDateChange}
            />
          )}

          <Picker
            selectedValue={category}
            onValueChange={(itemValue) => setCategory(itemValue)}
            style={styles.picker}
          >
            <Picker.Item label="Academic" value="Academic" />
            <Picker.Item label="Social" value="Social" />
            <Picker.Item label="Personal" value="Personal" />
          </Picker>

          <View style={styles.modalButtonContainer}>
            <Button title="Cancel" onPress={onClose} color="#FF3B30" />
            <Button title={editingReminder ? "Update" : "Add"} onPress={handleAdd} color="#34C759" />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContainer: {
        width: '90%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        width: '100%',
        borderColor: '#ccc',
        borderWidth: 1,
        padding: 15,
        marginBottom: 20,
        borderRadius: 10,
        fontSize: 16,
    },
    datePickerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 20,
    },
    pickerButton: {
        padding: 10,
        backgroundColor: '#eee',
        borderRadius: 10,
    },
    picker: {
        width: '100%',
        height: 150,
    },
    modalButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 20,
    },
});

export default AddReminderModal;