import { useAuth } from "@/app/authContext";
import { Redirect, Stack } from "expo-router";
import React from "react";

export default function RootLayout() {

	const { isLoggedIn } = useAuth(); 
    if (!isLoggedIn) return <Redirect href="../login" />; 

  return (
	<Stack>
		<Stack.Screen name="index" options={{ title: 'Beranda' }} />
		<Stack.Screen name="about" options={{ title: 'About Us' }} />
		<Stack.Screen name="product" options={{ title: 'Daftar Produk' }} />
		<Stack.Screen name="addproduct" options={{ title: 'Tambah Produk' }} />
    <Stack.Screen name="detailproduct/[productId]"  
	      options={{ title: 'Product Detail' }} />
    <Stack.Screen name="food" options={{ headerShown: false }} />
    <Stack.Screen name="movie" options={{ headerShown: false }} />
<Stack.Screen name="user/[userId]/post/[postId]"  
	      options={{ title: 'User Post' }} />
	

		<Stack.Screen name="game" options={{ title: 'Game' }} />

</Stack>


);

}
