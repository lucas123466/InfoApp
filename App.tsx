import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Técnico Salesiano</Text>
      <Text>¡Bienvenidos a nuestra institución educativa!</Text>

      <Button
        title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Conoce nuestras especialidades.')}
      />

      <Button
        title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Aquí encontrarás los horarios de clases.')}
      />

      <Button
        title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Comunícate con nuestra institución.')}
      />
    </View>
  );
}

