import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

type Bai7Props = {
    task: string;
    onDelete: () => void;
};

export default function Bai7({ task, onDelete }: Bai7Props) {
    return (
        <View style={styles.itemContainer}>
            <Text style={styles.text}>{task}</Text>
            <Button title="Xóa" color="#EF4444" onPress={onDelete} />
        </View>
    );
}

const styles = StyleSheet.create({
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: '#ddd',
    },
    text: {
        fontSize: 16,
    },
});
