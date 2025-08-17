import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// A small helper component to reduce repetition
const ScoreInput = ({ label, value, onChangeText, maxMarks }) => (
    <View style={styles.inputRow}>
        <Text style={styles.inputLabel}>{label} (/ {maxMarks})</Text>
        <TextInput
            style={styles.input}
            value={value === null ? '' : String(value)}
            onChangeText={onChangeText}
            keyboardType="numeric"
            placeholder="-"
            placeholderTextColor="#c7c7c7"
        />
    </View>
);

const CourseItem = ({ course, onDelete, onUpdate }) => {

    const handleScoreChange = (type, value, index = null) => {
        const score = value === '' ? null : parseFloat(value);
        let updatedCourse = { ...course };
        
        if (type === 'quiz') {
            let newQuizzes = [...updatedCourse.quizzes];
            // Validate score is not greater than max marks
            newQuizzes[index] = score > 15 ? 15 : score;
            updatedCourse.quizzes = newQuizzes;
        } else if (type === 'midterm') {
            updatedCourse.midterm = score > 120 ? 120 : score;
        } else if (type === 'final') {
            updatedCourse.final = score > 120 ? 120 : score;
        }

        onUpdate(updatedCourse);
    };

    const currentGrade = useMemo(() => {
        let accumulatedMarks = 0;
        let maxMarks = 0;

        course.quizzes.forEach(score => {
            if (score !== null && score !== '') {
                accumulatedMarks += parseFloat(score);
                maxMarks += 15;
            }
        });

        if (course.midterm !== null && course.midterm !== '') {
            accumulatedMarks += parseFloat(course.midterm);
            maxMarks += 120;
        }
        if (course.final !== null && course.final !== '') {
            accumulatedMarks += parseFloat(course.final);
            maxMarks += 120;
        }

        if (maxMarks === 0) return 'N/A';
        const percentage = (accumulatedMarks / maxMarks) * 100;
        return `${percentage.toFixed(2)}%`;
    }, [course]);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.courseName}>{course.name} ({course.credits} Credits)</Text>
                <TouchableOpacity onPress={() => onDelete(course.id)}>
                    <Ionicons name="trash-bin-outline" size={24} color="#FF3B30" />
                </TouchableOpacity>
            </View>
            <Text style={styles.gradeText}>Current Grade: {currentGrade}</Text>

            <View style={styles.scoresContainer}>
                <Text style={styles.sectionTitle}>Quizzes</Text>
                <View style={styles.quizGrid}>
                    {course.quizzes.map((score, index) => (
                        <ScoreInput
                            key={index}
                            label={`Quiz ${index + 1}`}
                            value={score}
                            onChangeText={(text) => handleScoreChange('quiz', text, index)}
                            maxMarks={15}
                        />
                    ))}
                </View>
                
                <Text style={styles.sectionTitle}>Exams</Text>
                <ScoreInput
                    label="Midterm Exam"
                    value={course.midterm}
                    onChangeText={(text) => handleScoreChange('midterm', text)}
                    maxMarks={120}
                />
                <ScoreInput
                    label="Final Exam"
                    value={course.final}
                    onChangeText={(text) => handleScoreChange('final', text)}
                    maxMarks={120}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 10,
        marginBottom: 10,
    },
    courseName: {
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
    },
    gradeText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#007AFF',
        textAlign: 'center',
    },
    scoresContainer: {},
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginTop: 10,
        marginBottom: 5,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 10,
    },
    quizGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    inputRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        width: '100%', // Full width for exams
    },
    inputLabel: {
        fontSize: 14,
        color: '#555',
    },
    input: {
        backgroundColor: '#f0f0f0',
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingVertical: 5,
        width: 70,
        textAlign: 'center',
        fontSize: 14,
    },
});

// Minor adjustment for quiz grid layout
styles.quizGrid.justifyContent = 'space-around';
styles.inputRow.width = '48%'; // Two columns for quizzes

export default CourseItem;