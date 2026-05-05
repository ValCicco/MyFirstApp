import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function BotonUCV({ titulo }) {
  return (
    <TouchableOpacity style={styles.boton}>
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    padding: 15,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center'
  },
  texto: {
    color: 'white',
    fontWeight: 'bold'
  }
});