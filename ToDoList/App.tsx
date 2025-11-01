import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import React, {useState, useEffect} from 'react';
import Task from './models/Task';

export default function App() {
  
  const [toDoItem, setItem] = useState('') // this is a string
  const [toDoList, setList] = useState<Item[]>([]) // this mean array of item objects

  interface Item {
    name: string,
    id: number,
    complete: boolean, // so that it can take on BOTH true and false values
  }

  const updateToDoList = () => {
    if (toDoItem.trim() === '') {
      alert('Empty input is not valid. Try again!')
    } else {
      const newItem: Item = {
        name: toDoItem,
        id: Date.now(),
        complete: false,
      }
    setList([...toDoList, newItem])
    setItem('')
    }
  }

  const updateComplete = (id: number) => {
    const updatedList = toDoList.map((item) => (
      item.id === id ? {...item, complete: !item.complete} : item
    ))
    setList(updatedList);
  }

  return (
    <View style={styles.container}>
      <Text> To Do List </Text>
      <TextInput placeholder = "What do you need to do today?" value = {toDoItem} onChangeText = {setItem}/>
      <Button title = "Lock In Your Item" onPress = {updateToDoList}/>
      <View style = {{height: 50}} />
      <Text>Here is your agenda for today:</Text>
      <View style = {{height: 10}} />
      {toDoList.map((item, index) => (
        <Text onPress = {() => updateComplete(item.id)}>{index}. {item.name} [{item.complete ? "COMPLETE" : "NOT COMPLETE"}]</Text>
      ))}
      <View style = {{height : 10}} />
      <Text>Tap on the item to mark it as complete!</Text>
      <View style = {{height: 10}} />
      <Text>Today's statistics:</Text>
      <Text>Number Of Completed Tasks: {toDoList.filter((item) => item.complete === true).length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
