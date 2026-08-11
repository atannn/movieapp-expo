import { useAuth } from '@/app/authContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Href, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import LogoutButton from '../component/logoutButton';

export default function Index() {
  const [username, setUsername] = useState<string>(''); 
  const { logout } = useAuth(); 
const cekLogin = async () => {
    try {
      const value = await AsyncStorage.getItem('username');
      if (value !== null) {
        setUsername(value); 
      } else {
        setUsername('');
        logout();
      }
    } catch (e) {
      console.error('Error reading username from AsyncStorage', e);
      setUsername(''); 
      logout();
    }
  };

  useEffect(() => {
    cekLogin()
  }, [username]);


  const router = useRouter();

const voice =(type:string)=>{
  var v="";
  if(type=='cat') v='Meoow meoow';
  if(type=='dog') v='Woof woof';
  if(type=='duck') v='kwaak kwaak';
  if(type=='feed') v='nyam nyaam';
  if(type=='cuddle') v='Zzzzzz...';
  return v
}
  const Pet = (prop:any) => {
    const [action, setAction] = useState(prop.type);
    return (
      <View>
      <Text>I am your pet! I am a {prop.color} {prop.type}.  {voice(action)}</Text>
      <Button title="Feed me"
        onPress={() =>setAction('feed')} />
        <Button title="Cuddle me"
        onPress={() => setAction('cuddle')} />
        <Button title="Play with me"
        onPress={() => setAction(prop.type)} />
      </View>
    );
  };


   const Nilai = (prop:any) => {
    const [angka, setAngka] = useState(50);
    return (
      <View>
      <Text>Nilai =  {angka}</Text>
      <Button title="+"
        onPress={() =>setAngka(angka+5)} />
        <Button title="-"
        onPress={() => setAngka(angka-5)} />
        
      </View>
    );
  };


  return (
    
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        
      }}
    >
      <Text
            style={{
              color:"red",
              fontSize:24
      }}>Hello {username}</Text>
      
      {/* <Pet type="cat" color="orange"/>
      <Pet type="dog"  color="black"/>
      <Pet type="duck" color="white" /> */}
      <Nilai/>


<Text style={{ fontSize:50, backgroundColor:'rgb(255,0,0)' }}
>&nbsp;&nbsp;&nbsp;&nbsp;</Text>

<Button
	title="Go to About"
	onPress={() => router.push('/about' as Href)}
/>

<Button
	title="Go to Product"
	onPress={() => router.push('/product' as Href)}
/>

<Button
	title="Go to Add Product"
	onPress={() => router.push('/addproduct' as Href)}
/>

<Button
title="Go to Food"
onPress={() => router.push('/food' as Href)} 
/>

<Button
title="Go to Movie"
onPress={() => router.push('/movie' as Href)} 
/>


<Button
  title="User 1 post 1"
  onPress={() => router.push('/user/1/post/1' as Href)}
/>
<Button
  title="User 1 post 2"
  onPress={() => router.push('/user/1/post/2' as Href)}
/>

<Button
  title="User 2 post 1"
  onPress={() => router.push('/user/2/post/1' as Href)}
/>

<Button
title="Go to Game"
onPress={() => router.push('/game' as Href)} 
/>


<LogoutButton/>

    </View>
  );
}
