import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/contextos/AuthContext';
import Login from './src/telas/Login';
import Tarefas from './src/telas/Tarefas';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Telas />
        <StatusBar style="dark" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

function Telas() {
  const { logado, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return logado ? <Tarefas /> : <Login />;
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
});