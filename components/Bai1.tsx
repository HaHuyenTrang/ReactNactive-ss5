import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Bai1() {
    return (
        <View style={styles.card}>
            <Image
                source={{ uri: 'https://scontent.fhan17-1.fna.fbcdn.net/v/t39.30808-6/511274193_1060903996239769_5945873770399517288_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeG71hVQ7qK0T9YqXdEoeCldqDFqNBNlUX-oMWo0E2VRf68Ufj2aWPFBLa_OLLNrT2XJAkommqjt_FrIWbOQaU1H&_nc_ohc=3i53HZAxk4kQ7kNvwG5S4fD&_nc_oc=Admsm6hB6j4Dl27P1oJjrAAMjHS2jBGNtnaSr8Xb2fB5o2vD3bwxdObHJzZxHhF5hZs&_nc_zt=23&_nc_ht=scontent.fhan17-1.fna&_nc_gid=kfaRVnT2bHsEvPyFa-c_oA&oh=00_AfawypTWV4DLSIN8PZ4h7xSj4y5UsJgNiLMHS1rMGdFsEQ&oe=68D81534' }}
                style={styles.avatar}
            />
            <Text style={styles.name}>Hà Huyền Trang</Text>
            <Text style={styles.title}>Lập trình viên React Native</Text>
            <Text style={styles.contact}>Email: hahuyentrang@example.com</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#f2f2f2',
        padding: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        alignItems: 'center',
        width: 250,
        marginTop: 50,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    title: {
        fontSize: 14,
        color: '#555',
        marginBottom: 5,
    },
    contact: {
        fontSize: 12,
        color: '#333',
    },
});

