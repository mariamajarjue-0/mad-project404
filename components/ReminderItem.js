import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const formatTimeLeft = (date) => {
    const now = new Date();
    const secondsLeft = (date.getTime() - now.getTime()) / 1000;

    if (secondsLeft < 0) return 'Event has passed';
    if (secondsLeft < 60) return 'in less than a minute';
    
    const minutesLeft = Math.floor(secondsLeft / 60);
    if (minutesLeft < 60) return `in ${minutesLeft} minute(s)`;

    const hoursLeft = Math.floor(minutesLeft / 60);
    if (hoursLeft < 24) return `in ${hoursLeft} hour(s)`;

    const daysLeft = Math.floor(hoursLeft / 24);
    return `in ${daysLeft} day(s)`;
};

const getCategoryStyle = (category) => {
    switch (category) {
        case 'Academic':
            return {
                borderColor: '#007AFF',
                backgroundColor: '#EBF5FF',
            };
        case 'Social':
            return {
                borderColor: '#34C759',
                backgroundColor: '#E5F9E7',
            };
        case 'Personal':
            return {
                borderColor: '#FF9500',
                backgroundColor: '#FFF5E5',
            };
        default:
            return {
                borderColor: '#8E8E93',
                backgroundColor: '#F2F2F7',
            };
    }
};

const ReminderItem = ({ item, onDelete, onToggleNotifications, onEdit }) => {
    const [timeLeft, setTimeLeft] = useState(formatTimeLeft(item.date));

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(formatTimeLeft(item.date));
        }, 30000);

        return () => clearInterval(interval);
    }, [item.date]);

    const categoryStyle = getCategoryStyle(item.category);

    return (
        <View style={[styles.listItem, categoryStyle, {borderLeftWidth: 5}]}>
            <View style={styles.textContainer}>
                <Text style={styles.reminderText}>{item.text}</Text>
                <Text style={styles.timeText}>
                    {item.date.toLocaleString()} ({timeLeft})
                </Text>
                <Text style={styles.categoryText}>{item.category}</Text>
            </View>
            <View style={styles.controlsContainer}>
                <Switch 
                    trackColor={{ false: "#767577", true: "#81b0ff" }}
                    thumbColor={item.notificationsEnabled ? "#007AFF" : "#f4f3f4"}
                    onValueChange={() => onToggleNotifications(item.id)}
                    value={item.notificationsEnabled}
                />
                 <View style={styles.buttonsRow}>
                    <TouchableOpacity onPress={() => onEdit(item)}>
                        <Ionicons name="create-outline" size={24} color="#007AFF" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => onDelete(item.id)}>
                        <Ionicons name="trash-outline" size={24} color="#FF3B30" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    listItem: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    textContainer: {
        flex: 1,
    },
    reminderText: {
        fontSize: 16,
        fontWeight: '600',
    },
    timeText: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    categoryText: {
        fontSize: 12,
        color: '#333',
        marginTop: 4,
        fontWeight: '500',
        backgroundColor: '#ddd',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 8,
        alignSelf: 'flex-start'
    },
    controlsContainer: {
        alignItems: 'center',
        marginLeft: 10,
    },
    buttonsRow: {
        flexDirection: 'row',
        marginTop: 10,
        width: 60,
        justifyContent: 'space-between',
    }
});

export default ReminderItem;