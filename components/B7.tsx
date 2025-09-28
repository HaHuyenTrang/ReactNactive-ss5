import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, FlatList } from 'react-native';
import Bai7 from './Bai7';

export default function B7() {
    const [todos, setTodos] = useState(['Học React Native', 'Làm bài tập']);
    const [newTodo, setNewTodo] = useState('');

    const addTodo = () => {
        if (newTodo.trim() === '') return;
        setTodos([...todos, newTodo]);
        setNewTodo('');
    };

    // hàm xóa công việc theo index
    const deleteTodo = (index: number) => {
        const newList = todos.filter((_, i) => i !== index);
        setTodos(newList);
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
                renderItem={({ item, index }) => (
                    <Bai7
                        task={item}
                        onDelete={() => deleteTodo(index)}
                    />
                )}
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
});
