import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Bai2({ avatarUrl, name, jobTitle, contactInfo }) {
    return (
        <View style={styles.card}>
            <Image source={{ uri: avatarUrl }} style={styles.avatar} />
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.title}>{jobTitle}</Text>
            <Text style={styles.contact}>{contactInfo}</Text>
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
        marginTop: 20,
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


