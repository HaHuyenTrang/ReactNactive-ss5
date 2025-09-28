import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Bai10() {
    // State 3 màu
    const [red, setRed] = useState(0);
    const [green, setGreen] = useState(0);
    const [blue, setBlue] = useState(0);

    // tăng/giảm giá trị màu, giữ trong 0–255
    const changeColor = (color: 'red' | 'green' | 'blue', amount: number) => {
        if (color === 'red') setRed((prev) => Math.min(255, Math.max(0, prev + amount)));
        if (color === 'green') setGreen((prev) => Math.min(255, Math.max(0, prev + amount)));
        if (color === 'blue') setBlue((prev) => Math.min(255, Math.max(0, prev + amount)));
    };

    return (
        <View style={styles.container}>
            {/* xem trước màu */}
            <View
                style={[
                    styles.preview,
                    { backgroundColor: `rgb(${red}, ${green}, ${blue})` },
                ]}
            />

            {/* Red */}
            <View style={styles.row}>
                <Text style={styles.label}>Red: {red}</Text>
                <Button title="+" onPress={() => changeColor('red', 15)} />
                <Button title="-" onPress={() => changeColor('red', -15)} />
            </View>

            {/* Green */}
            <View style={styles.row}>
                <Text style={styles.label}>Green: {green}</Text>
                <Button title="+" onPress={() => changeColor('green', 15)} />
                <Button title="-" onPress={() => changeColor('green', -15)} />
            </View>

            {/* Blue */}
            <View style={styles.row}>
                <Text style={styles.label}>Blue: {blue}</Text>
                <Button title="+" onPress={() => changeColor('blue', 15)} />
                <Button title="-" onPress={() => changeColor('blue', -15)} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F3F4F6',
    },
    preview: {
        height: 150,
        borderRadius: 12,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        justifyContent: 'space-between',
    },
    label: {
        fontSize: 18,
        fontWeight: '500',
        width: 100,
    },
});
