import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';


const ConfirmationScreen = ({ route, navigation }) => {
  const { data } = route.params;


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Confirmation</Text>
      <Text style={styles.text}>Student ID: {data.studentId}</Text>
      <Text style={styles.text}>Full Name: {data.fullName}</Text>
      <Text style={styles.text}>Course: {data.course}</Text>
      <Text style={styles.text}>Year Level: {data.yearLevel}</Text>

      <View style={styles.button}>
        <Button color="#6f5e4f" title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}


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
  text: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    width: '800px',
    display: 'flex',
    alignItems: 'center',
  },
});

export default ConfirmationScreen;