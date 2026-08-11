import React from "react";
import { Image, ImageBackground, ScrollView, StyleSheet, View } from "react-native";
  

export default function About() {
  return ( 
     <ScrollView >



    <ScrollView horizontal={true}>

    <View style={styles.vparent}>
      <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/millie/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

       <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/neo/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

       <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/bella/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

    </View>
    </ScrollView>


    <ScrollView horizontal={true}>
      <View style={styles.vparent}>
      <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/poppy/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

       <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/louie/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

       <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/neo_banana/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

      </View>
    </ScrollView>



    <ScrollView horizontal={true}>
      <View style={styles.vparent}>
      <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/neo_2/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

       <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/millie_neo/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

       <ImageBackground
        style={styles.imgkucing}
        source={{uri: 'https://placecats.com/300/400'}}>
        <Image source={require('../../assets/images/missing.png')} />  
      </ImageBackground>

      </View>
    </ScrollView>


    </ScrollView>
  );
}
const styles = StyleSheet.create({
    vparent:{
      flex: 1,
      justifyContent:'center',
      alignItems: 'center',
      flexDirection:'row'
    },
    imgkucing: {
      width: 300,
      height: 400,
      justifyContent:'flex-end',
      marginTop : 20,
      marginRight :5
    },
  });
