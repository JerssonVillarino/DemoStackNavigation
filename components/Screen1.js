import { StyleSheet, View, Button,Text} from 'react-native';

export default function Screen1() {
  return (
    <View style={styles.container}>
        <Text style={styles.text}>pantalla 1</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24
  },
  text:{
    fontSize:18,
  }
});
