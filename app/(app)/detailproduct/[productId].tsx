import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
export default function UserDetail() {
	const { productId } = useLocalSearchParams(); 
	return (
		<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
			<Text>Product ID: {productId}</Text>
		</View>
	);
}
