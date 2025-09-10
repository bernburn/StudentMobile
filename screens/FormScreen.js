import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const FormScreen = ({ navigation }) => {
  const [data, setData] = useState({
    studentId: '',
    fullName: '',
    course: '',
    yearLevel: '',
    dateRegistered: '',
  });

  

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Information Form</Text>
        <TextInput style={styles.input} placeholder="Student ID" onChangeText={val => setData({ ...data, studentId: val })} />
        <TextInput style={styles.input} placeholder="Full Name" onChangeText={val => setData({ ...data, fullName: val })} />
        <TextInput style={styles.input} placeholder="Course" onChangeText={val => setData({ ...data, course: val })} />
        <TextInput style={styles.input} placeholder="Year Level" keyboardType="numeric" onChangeText={val => setData({ ...data, yearLevel: val })} />
      <Button
        title="Submit"
        onPress={() => navigation.navigate('Confirmation', { data })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    width: '800px',
  },
});

export default FormScreen;