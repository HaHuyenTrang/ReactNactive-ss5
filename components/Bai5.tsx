import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function Bai5() {
    // state lưu tên đăng nhập và mật khẩu
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // hàm xử lý khi nhấn nút đăng nhập
    const handleLogin = () => {
        Alert.alert('Thông tin đăng nhập', `Email: ${email}\nMật khẩu: ${password}`);
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Nhập email"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Nhập mật khẩu"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <Button title="Đăng nhập" onPress={handleLogin} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        padding: 10,
        marginBottom: 12,
    },
});
