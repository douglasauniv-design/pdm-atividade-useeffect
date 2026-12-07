import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ParkingSensor from "./components/ParkingSensor";

export default function App() {
  // Controla se o componente do sensor está montado na tela
  const [sensorOn, setSensorOn] = useState<boolean>(true);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Sensor de Estacionamento</Text>
      <Text style={styles.subtitle}>Acompanhe o ciclo de vida pelo console</Text>

      {/* Renderização condicional: desligar remove o sensor da tela e dispara o cleanup */}
      {sensorOn ? (
        <ParkingSensor />
      ) : (
        <View style={styles.offCard}>
          <Text style={styles.offText}>Sensor desligado</Text>
        </View>
      )}

      <Pressable
        onPress={() => setSensorOn(!sensorOn)}
        style={({ pressed }) => [
          styles.toggleButton,
          sensorOn ? styles.turnOffButton : styles.turnOnButton,
          pressed && styles.togglePressed,
        ]}
      >
        <Text style={styles.toggleText}>{sensorOn ? "Desligar sensor" : "Ligar sensor"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#f8fafc",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: 8,
  },
  offCard: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
    borderStyle: "dashed",
    paddingVertical: 80,
    alignItems: "center",
  },
  offText: {
    fontSize: 16,
    color: "#64748b",
  },
  toggleButton: {
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
  },
  turnOffButton: {
    backgroundColor: "#dc2626",
  },
  turnOnButton: {
    backgroundColor: "#16a34a",
  },
  togglePressed: {
    opacity: 0.8,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#f8fafc",
  },
});
