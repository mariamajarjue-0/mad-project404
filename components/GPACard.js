import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const GPACard = ({ gpa }) => {
    const getGpaColor = () => {
        if (gpa >= 3.5) return '#34C759'; // Green
        if (gpa >= 2.5) return '#FF9500'; // Orange
        return '#FF3B30'; // Red
    };

    return (
        <View style={styles.card}>
            <Text style={styles.label}>Overall GPA</Text>
            <Text style={[styles.gpaText, { color: getGpaColor() }]}>{gpa}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 4,
        marginBottom: 20,
    },
    label: {
        fontSize: 18,
        color: '#666',
        fontWeight: '500',
    },
    gpaText: {
        fontSize: 52,
        fontWeight: 'bold',
        marginTop: 5,
    },
});

export default GPACard;