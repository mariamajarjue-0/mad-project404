import React, { useState } from 'react';
import { Modal, View, Text, TextInput, Button, StyleSheet, KeyboardAvoidingView } from 'react-native';

const AddCourseModal = ({ visible, onClose, onAddCourse }) => {
    const [name, setName] = useState('');
    const [credits, setCredits] = useState('');

    const handleAdd = () => {
        if (name.trim() && credits.trim()) {
            onAddCourse(name, credits);
            setName('');
            setCredits('');
        }
    };

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <KeyboardAvoidingView behavior="padding" style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalTitle}>Add New Course</Text>
                    <TextInput
                        placeholder="Course Name"
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                    />
                    <TextInput
                        placeholder="Number of Credits"
                        style={styles.input}
                        value={credits}
                        onChangeText={setCredits}
                        keyboardType="numeric"
                    />
                    <View style={styles.modalButtonContainer}>
                        <Button title="Cancel" onPress={onClose} color="#FF3B30" />
                        <Button title="Add Course" onPress={handleAdd} color="#007AFF" />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

// Styles remain the same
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
    },
    modalTitle: {
        fontSize: 22,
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
    },
    modalButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
});

export default AddCourseModal;