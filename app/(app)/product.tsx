import { useRouter } from 'expo-router';
import React from "react";
import { FlatList, Image, ScrollView, StyleSheet, Text, View } from "react-native";


export let DATA = [
      {
        id: 1,
        nama: "Bayam Udang Kukus",
        desk:"Si Kecil termasuk susah makan sayur? Sajikan kreasi Bayam Udang Kukus ini. Paduan bayam dengan gurihnya udang pasti membuat semua orang senang melahapnya.",
        photo:"https://assets.unileversolutions.com/recipes-v3/125005-default.jpg"
      },
      {
        id: 2,
        nama: "Iga Konro Bakar",
        desk:"Buat acara spesial, iga bakar istimewa dengan bumbu khas Makassar pasti jadi juara. Diimasak hingga empuk lalu dibakar di atas api arang. Sedapnya!",
        photo:" https://assets.unileversolutions.com/recipes-v3/125014-default.jpg"
      },
      {
        id: 3,
        nama: "Semur Daging",
        desk:" Resep Gurame Goreng Crispy yang garing diluar dan lembut di dalam. Sajikan bersama nasi putih dan saus sambal asam manis, lezat!",
        photo:" https://assets.unileversolutions.com/recipes-v3/125568-default.jpg"
      
      },
    ];
export default function Product() {
  
  const router = useRouter();
  

  return ( 
    <ScrollView>
    <View >
      <FlatList
        data={DATA}
        renderItem={({ item }) => (
          <View style={styles.vparent}> 
            <Text style={styles.judul}>{item.nama}</Text>
            <Image style={styles.imgresep} source={{uri: item.photo}} />
            <Text>{item.desk}</Text>
          </View>
        )}
    />

    </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
    vparent:{
      flex: 1,
      justifyContent:'center',
      alignItems: 'center',
      borderStyle:'solid',
      borderColor:'grey',
      borderWidth:1,
      borderRadius:15,
      margin:5,
      padding:10,

    },
    imgresep: {
      width: 300,
      height:200,
      justifyContent:'flex-end',
      marginTop : 20,
      marginRight :5
    },

    judul:{
      fontSize:21,
      color:'blue'
    }
  });