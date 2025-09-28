import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Bai9() {
    //lưu trạng thái
    const [currentLight, setCurrentLight] = useState('green');

    // Hàm chuyển đèn theo chu kỳ: green -> yellow -> red -> green...
    const changeLight = () => {
        if (currentLight === 'green') setCurrentLight('yellow');
        else if (currentLight === 'yellow') setCurrentLight('red');
        else setCurrentLight('green');
    };

    //  trả style đèn dựa trên trạng thái
    const getLightStyle = (color: string) => {
        const isActive = currentLight === color;
        let baseColor = '#555'; // màu mờ khi tắt
        if (color === 'red') baseColor = isActive ? 'red' : '#7F1D1D';
        if (color === 'yellow') baseColor = isActive ? 'yellow' : '#A16207';
        if (color === 'green') baseColor = isActive ? 'green' : '#064E3B';
        return [styles.light, { backgroundColor: baseColor, opacity: isActive ? 1 : 0.3 }];
    };

    return (
        <View style={styles.container}>
            <View style={getLightStyle('red')} />
            <View style={getLightStyle('yellow')} />
            <View style={getLightStyle('green')} />

            <TouchableOpacity style={styles.button} onPress={changeLight}>
                <Text style={styles.buttonText}>Chuyển Đèn</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
    },
    light: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginVertical: 10,
    },
    button: {
        marginTop: 30,
        backgroundColor: '#2563EB',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});
