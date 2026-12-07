import { useEffect, useState } from "react";
import { Alert, Platform, Pressable, StyleSheet, Text, View } from "react-native";

// Limite (em cm) abaixo do qual cada barra acende, da mais distante para a mais próxima
const barLimits = [120, 90, 60, 40, 20];

// Valores que os botões somam ou subtraem da distância
const steps = [-10, -5, 5, 10];

// Escolhe o texto e a cor do status conforme a faixa de distância
const getStatus = (value: number) => {
  if (value < 20) return { label: "PERIGO", color: "#f87171" };
  if (value < 60) return { label: "ATENÇÃO", color: "#facc15" };
  return { label: "LIVRE", color: "#4ade80" };
};

export default function ParkingSensor() {
  // Distância até o obstáculo, em centímetros (nome definido pelo enunciado)
  const [distancia, setDistancia] = useState<number>(100);

  // 1. Montagem (array vazio): roda uma única vez, quando o sensor aparece na tela
  useEffect(() => {
    console.log("📡 Sistema de Sensores Iniciado");

    // Log a cada 2 segundos, só para mostrar que o sistema está "vivo"
    const intervalId = setInterval(() => {
      console.log("🔄 Sensor ativo — monitorando...");
    }, 2000);

    // 3. Limpeza: roda quando o sensor sai da tela (unmount)
    return () => {
      clearInterval(intervalId);
      console.log("📴 Sistema de Sensores Desligado");
    };
  }, []);

  // 2. Monitoramento (array [distancia]): roda sempre que a distância muda
  useEffect(() => {
    if (distancia < 20) {
      // Alert.alert não funciona no navegador; no web usamos o alert do browser
      if (Platform.OS === "web") {
        window.alert("⚠️ PERIGO: Muito Próximo!");
      } else {
        Alert.alert("⚠️ PERIGO: Muito Próximo!");
      }
    }
  }, [distancia]);

  // Soma o passo à distância atual, sem deixar o valor ficar negativo
  const changeDistance = (step: number) => {
    setDistancia(Math.max(0, distancia + step));
  };

  const status = getStatus(distancia);

  return (
    <View style={styles.card}>
      {/* Indicador de barras: cada uma acende quando a distância fica abaixo do seu limite */}
      <View style={styles.bars}>
        {barLimits.map((limit, index) => (
          <View
            key={index}
            style={[
              styles.bar,
              { height: 24 + index * 16 },
              distancia < limit && { backgroundColor: status.color },
            ]}
          />
        ))}
      </View>

      <Text style={styles.distance}>{distancia} cm</Text>

      <View style={[styles.statusPill, { borderColor: status.color }]}>
        <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
      </View>

      {/* Botões de ajuste gerados a partir do array de passos */}
      <View style={styles.controls}>
        {steps.map((step, index) => (
          <Pressable
            key={index}
            onPress={() => changeDistance(step)}
            style={({ pressed }) => [styles.stepButton, pressed && styles.stepButtonPressed]}
          >
            <Text style={styles.stepText}>{step > 0 ? `+${step}` : step}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
    padding: 24,
    alignItems: "center",
    gap: 16,
  },
  bars: {
    // Linha de barras alinhadas pela base, crescendo para cima
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    height: 96,
  },
  bar: {
    width: 22,
    borderRadius: 6,
    backgroundColor: "#334155",
  },
  distance: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#f8fafc",
  },
  statusPill: {
    borderWidth: 2,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 18,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  controls: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  stepButton: {
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  stepButtonPressed: {
    backgroundColor: "#334155",
  },
  stepText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#f8fafc",
  },
});
