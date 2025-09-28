import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export default function Bai4() {
    // state boolean: true = đã thích, false = chưa thích
    const [liked, setLiked] = useState(false);

    // hàm xử lý nhấn nút
    const toggleLike = () => {
        setLiked(!liked);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={toggleLike}
                style={[
                    styles.button,
                    liked ? styles.likedButton : styles.unlikedButton,
                ]}
            >
                <Text style={styles.text}>
                    {liked ? 'Đã thích' : 'Thích'}
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 6,
    },
    unlikedButton: {
        backgroundColor: '#ccc',
    },
    likedButton: {
        backgroundColor: '#007BFF',
    },
    text: {
        color: '#fff',
        fontSize: 16,
    },
});
