import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
export default function UserPost() {
    const { userId,postId } = useLocalSearchParams(); 
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>User: {userId}, Post: {postId}</Text>
        </View>
    );
}
