import AsyncStorage from '@react-native-async-storage/async-storage';
import { Button, Chip, Image, LinearProgress, Text } from "@rneui/base";
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import Question from "./question";

export default function Game() {
  const batas=10
  const [count, setCount] = useState(batas);
  const intervalRef = useRef<null|number>(null);
   const quiz: Question[] = [
            new Question('Not a member of Avengers ', 'Ironman','Hulk', 'Thor', 'Green Lantern', 'Green Lantern','https://variety.com/wp-content/uploads/2014/04/01-avengers-2012.jpg?w=1000&h=667&crop=1&resize=1360%2C907'),
            new Question("Not a member of Teletubbies", 'Dipsy','Patrick', 'Laalaa', 'Poo', 'Patrick','https://awsimages.detik.net.id/community/media/visual/2022/08/12/teletubbies-1_169.png?w=1200'),
            new Question("Not a member of Justice League", 'Batman', 'Antman', 'Superman', 'Flash', 'Antman','https://mmc.tirto.id/image/otf/970x0/2017/11/15/JusticeLeague_6008_ratio-16x9.JPG'),
            new Question("Not a member of BTS", 'Jungkook','Jimin', 'Sugimin', 'Suga', 'Sugimin','https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1623293612/fc4574xcttdacmkhqncq.jpg'),
         ];
 
  const [nomor, setNomor] = useState(0);
  const [skor, setSkor] = useState(0);
  const [selesai,setSelesai]=useState(false);
  const [username, setUsername] = useState<string>('');
  const [highScore, setHighScore] = useState<{name: string, score: number} | null>(null);
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  function toHHMMSS (v:any) {
    const sec_num = parseInt(v, 10); 
    const hours   = Math.floor(sec_num / 3600);
    const minutes = Math.floor((sec_num - (hours * 3600)) / 60);
    const seconds = sec_num - (hours * 3600) - (minutes * 60);
    let hours_str=hours.toString()
    let minutes_str=minutes.toString()
    let seconds_str=seconds.toString()
    if (hours   < 10) hours_str   = "0"+ hours_str;
    if (minutes < 10) minutes_str = "0"+minutes;
    if (seconds < 10) seconds_str = "0"+seconds;
    return hours_str+':'+minutes_str+':'+seconds_str;
}


const start = () => {
    if (intervalRef.current !== null) return; // already running
    intervalRef.current = setInterval(() => {
      setCount(c => c - 1); // functional update = always latest value
    }, 1000);
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const reset = () => {
    stop();          // stop ticking
    setCount(0);     // back to zero
  };

  // Load username and high score on component mount
  useEffect(() => {
    loadUserData();
    loadHighScore();
  }, []);

  useEffect(() => { start()
    return () => stop();
  }, []);
 // run once

  const loadUserData = async () => {
    try {
      const value = await AsyncStorage.getItem('username');
      if (value !== null) {
        setUsername(value);
      }
    } catch (e) {
      console.error('Error reading username from AsyncStorage', e);
    }
  };

  const loadHighScore = async () => {
    try {
      const value = await AsyncStorage.getItem('highScore');
      if (value !== null) {
        setHighScore(JSON.parse(value));
      }
    } catch (e) {
      console.error('Error reading high score from AsyncStorage', e);
    }
  };

  const saveHighScore = async (name: string, score: number) => {
    try {
      const newHighScore = { name, score };
      await AsyncStorage.setItem('highScore', JSON.stringify(newHighScore));
      setHighScore(newHighScore);
    } catch (e) {
      console.error('Error saving high score to AsyncStorage', e);
    }
  };

  const checkHighScore = () => {
    if (!highScore || skor > highScore.score) {
      setIsNewHighScore(true);
      saveHighScore(username, skor);
    }
  };

 const checkAnswer = (selected: string) => {
        let temp2;
        stop()
        if (selected === quiz[nomor].answer) {
           setSkor(sk=>sk+100);
         }
        if (nomor < quiz.length - 1) {
            setNomor(n => n + 1);
        }
        else
        {
            setSelesai(true);
            checkHighScore();
        }
        setCount(batas);
        start();
    }

      useEffect(() => {
        if (count > 0) return;
        stop(); // stop current interval
        if (nomor < quiz.length - 1) {
            setNomor(n => n + 1);
            setCount(batas);
            start(); // start for the next question
        } else {
             setSelesai(true);
             checkHighScore();
        }
    }, [count]);


 if(selesai)
    {
      return <View style={styles.container}>
        {isNewHighScore && (
          <View style={styles.congratulationContainer}>
            <Text h2 style={styles.congratulationText}>🎉 CONGRATULATIONS! 🎉</Text>
            <Text h4 style={styles.congratulationText}>New High Score!</Text>
            <Image
              style={styles.congratulationImage}
              source={{uri: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop'}}
            />
          </View>
        )}
        
        <Text h3>Selamat {username}!</Text>
        <Text h4>Skor Anda:</Text>
        <Chip
            type="outline"
            title={skor.toString()}
        />
        
        {highScore && (
          <View style={styles.highScoreContainer}>
            <Text h4>High Score:</Text>
            <Text>{highScore.name}: {highScore.score}</Text>
          </View>
        )}
        
        <Button 
          title="Main Lagi" 
          onPress={() => {
            setSelesai(false);
            setNomor(0);
            setSkor(0);
            setIsNewHighScore(false);
            setCount(batas);
            start();
          }}
        />
        </View>
    }
            
    else
    {


  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "flex-start" }}>
      <LinearProgress animation={false} value={1-(count/batas)}
         color="#44aa77" />

      <Text style={{ fontSize: 20, fontWeight: "200" }}>{toHHMMSS(count)}</Text>
      
{/*       <View style={styles.row}>
        <Button title="Start" onPress={start} />
        <Button title="Stop" onPress={stop} />
        <Button title="Reset" onPress={reset} />
      </View> */}

    <Image
            style={styles.imageSoal}
            source={{uri:quiz[nomor].url }}
        />
    <Text h3>{quiz[nomor].question}</Text>
    	<View style={styles.container}>
        <Button title={"A. "+quiz[nomor].option_a} type="outline" 
        onPress={() =>{checkAnswer(quiz[nomor].option_a)}} />
        <Button title={"B. "+quiz[nomor].option_b} type="outline" 
        onPress={() =>{checkAnswer(quiz[nomor].option_b)}} />
        <Button title={"C. "+quiz[nomor].option_c} type="outline" 
        onPress={() =>{checkAnswer(quiz[nomor].option_c)}} />
        <Button title={"D. "+quiz[nomor].option_d} type="outline" 
        onPress={() =>{checkAnswer(quiz[nomor].option_d)}} />
    </View>

     <Text>Skor={skor}</Text>
    </View>
  );
  }
}


const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "flex-start", gap: 16 },
  number: { fontSize: 14, fontWeight: "200" },
  row: { flexDirection: "row", gap: 12 },
  imageSoal:{height:200,width:250},
  congratulationContainer: {
    alignItems: "center",
    backgroundColor: "#FFD700",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#FFA500"
  },
  congratulationText: {
    color: "#FF4500",
    fontWeight: "bold",
    textAlign: "center"
  },
  congratulationImage: {
    height: 150,
    width: 200,
    borderRadius: 10,
    marginTop: 10
  },
  highScoreContainer: {
    alignItems: "center",
    backgroundColor: "#E6E6FA",
    padding: 15,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#9370DB"
  }
});
