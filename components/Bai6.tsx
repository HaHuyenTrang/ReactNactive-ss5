import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList } from 'react-native';

export default function Bai6() {
    // mảng công việc ban đầu
    const [todos, setTodos] = useState(['Học React Native', 'Làm bài tập']);
    // state lưu công việc mới đang nhập
    const [newTodo, setNewTodo] = useState('');

    const addTodo = () => {
        if (newTodo.trim() === '') return; // không thêm nếu rỗng
        setTodos([...todos, newTodo]); // thêm công việc mới vào mảng
        setNewTodo(''); // xóa ô input
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Nhập công việc mới"
                value={newTodo}
                onChangeText={setNewTodo}
            />
            <Button title="Thêm" onPress={addTodo} />

            <FlatList
                data={todos}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => <Text style={styles.todoItem}>{item}</Text>}
                style={{ marginTop: 20, width: '100%' }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        marginTop: 40,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        padding: 10,
        marginBottom: 12,
    },
    todoItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderColor: '#ddd',
        fontSize: 16,
    },
});
