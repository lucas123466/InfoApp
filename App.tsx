import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Nombre: Lucas Merchán</Text>

      <Button
        title="Clases"
        onPress={() => Alert.alert('Clases', 'Aquí encontrarás tus clases pendientes.')}
      />

      <Button
        title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Aquí encontrarás tus actividades.')}
      />

      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Aquí encontrarás tus recordatorios.')}
      />
    </View>
  );
}


