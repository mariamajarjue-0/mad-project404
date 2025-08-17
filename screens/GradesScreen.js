import React, { useState, useEffect, useMemo } from 'react';
// Import KeyboardAvoidingView and Platform for better UI
import { View, Text, StyleSheet, SafeAreaView, Button, FlatList, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

import CourseItem from '../components/CourseItem';
import AddCourseModal from '../components/AddCourseModal';
import GPACard from '../components/GPACard';

export default function GradesScreen({ navigation }) {
    const [courses, setCourses] = useState([]);
    const [isModalVisible, setModalVisible] = useState(false);
    const isFocused = useIsFocused();

    useEffect(() => {
        if (isFocused) {
            loadCourses();
        }
    }, [isFocused]);

    const loadCourses = async () => {
        try {
            const jsonValue = await AsyncStorage.getItem('@courses_v2');
            setCourses(jsonValue != null ? JSON.parse(jsonValue) : []);
        } catch (e) {
            console.error("Failed to load courses.", e);
        }
    };

    const saveCourses = async (newCourses) => {
        try {
            const jsonValue = JSON.stringify(newCourses);
            await AsyncStorage.setItem('@courses_v2', jsonValue);
            setCourses(newCourses);
        } catch (e) {
            console.error("Failed to save courses.", e);
        }
    };

    const handleAddCourse = (name, credits) => {
        const newCourse = {
            id: Date.now().toString(),
            name,
            credits: parseInt(credits, 10),
            quizzes: [null, null, null, null],
            midterm: null,
            final: null,
        };
        saveCourses([...courses, newCourse]);
        setModalVisible(false);
    };

    const handleDeleteCourse = (courseId) => {
        Alert.alert(
            "Delete Course",
            "Are you sure you want to delete this course and all its grades?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", style: "destructive", onPress: () => {
                    const updatedCourses = courses.filter(course => course.id !== courseId);
                    saveCourses(updatedCourses);
                }}
            ]
        );
    };

    const calculateGPA = useMemo(() => {
        let totalPoints = 0;
        let totalCredits = 0;

        courses.forEach(course => {
            let accumulatedMarks = 0;
            let maxMarks = 0;

            // Helper to check for a valid, non-null number (including 0)
            const isValidScore = (score) => typeof score === 'number' && !isNaN(score);

            // Quizzes
            course.quizzes.forEach(score => {
                // THE FIX: Use the robust isValidScore check
                if (isValidScore(score)) {
                    accumulatedMarks += score;
                    maxMarks += 15;
                }
            });

            // Midterm
            // THE FIX: Use the robust isValidScore check
            if (isValidScore(course.midterm)) {
                accumulatedMarks += course.midterm;
                maxMarks += 120;
            }

            // Final
            // THE FIX: Use the robust isValidScore check
            if (isValidScore(course.final)) {
                accumulatedMarks += course.final;
                maxMarks += 120;
            }

            if (maxMarks > 0) {
                const finalPercentage = (accumulatedMarks / maxMarks);
                let gradePoint = finalPercentage* course.credits;

                totalPoints += gradePoint * course.credits;
                totalCredits += course.credits;
            }
        });

        if (totalCredits === 0) return '0.00';
        return (totalPoints / totalCredits).toFixed(2);
    }, [courses]);

    return (
        <SafeAreaView style={styles.container}>
             <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingContainer}
            >
                <Text style={styles.title}>Grade Tracker</Text>

                <GPACard gpa={calculateGPA} />

                <Button title="Add New Course" onPress={() => setModalVisible(true)} />

                <AddCourseModal
                    visible={isModalVisible}
                    onClose={() => setModalVisible(false)}
                    onAddCourse={handleAddCourse}
                />

                <FlatList
                    data={courses}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <CourseItem
                            course={item}
                            onDelete={handleDeleteCourse}
                            onUpdate={(updatedCourse) => {
                                const newCourses = courses.map(c => c.id === updatedCourse.id ? updatedCourse : c);
                                saveCourses(newCourses);
                            }}
                        />
                    )}
                    ListEmptyComponent={<Text style={styles.emptyText}>No courses added yet.</Text>}
                    style={styles.list}
                />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    keyboardAvoidingContainer: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    list: {
        marginTop: 20,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        fontSize: 16,
        color: '#888',
    },
});