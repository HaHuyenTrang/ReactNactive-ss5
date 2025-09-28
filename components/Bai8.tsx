import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Bai8() {
    const [display, setDisplay] = useState('');

    //  xử lý nhấn số hoặc phép toán
    const handlePress = (value: string) => {
        setDisplay(display + value);
    };

    // hàm tính
    const handleEqual = () => {
        try {
            // dùng eval để tính toán đơn giản 
            const result = eval(display);
            setDisplay(result.toString());
        } catch (e) {
            setDisplay('Error');
        }
    };

    const handleClear = () => {
        setDisplay('');
    };

    const buttons = [
        ['7', '8', '9', '/'],
        ['4', '5', '6', '*'],
        ['1', '2', '3', '-'],
        ['0', 'C', '=', '+'],
    ];

    return (
        <View style={styles.container}>
            <View style={styles.displayContainer}>
                <Text style={styles.displayText}>{display || '0'}</Text>
            </View>

            {buttons.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((button) => (
                        <TouchableOpacity
                            key={button}
                            style={styles.button}
                            onPress={() => {
                                if (button === '=') handleEqual();
                                else if (button === 'C') handleClear();
                                else handlePress(button);
                            }}
                        >
                            <Text style={styles.buttonText}>{button}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        padding: 16,
        backgroundColor: '#F3F4F6',
    },
    displayContainer: {
        height: 100,
        justifyContent: 'center',
        alignItems: 'flex-end',
        backgroundColor: '#E5E7EB',
        padding: 10,
        marginBottom: 20,
        borderRadius: 8,
    },
    displayText: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    button: {
        flex: 1,
        marginHorizontal: 5,
        backgroundColor: '#D1D5DB',
        justifyContent: 'center',
        alignItems: 'center',
        height: 60,
        borderRadius: 8,
    },
    buttonText: {
        fontSize: 24,
        fontWeight: '600',
    },
});
