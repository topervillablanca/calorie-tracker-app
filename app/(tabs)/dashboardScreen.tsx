import { useState, useEffect } from "react";
import { StyleSheet, Text, View, Platform } from "react-native";
import { Pedometer } from "expo-sensors";

export default function DashboardScreen() {
  const [isPedometerAvailable, setIsPedometerAvailable] = useState("checking");
  const [stepCount, setStepCount] = useState(0);
  const [calories, setCalories] = useState(0);

  useEffect(() => {
    if (Platform.OS === "web") {
      setIsPedometerAvailable("Not supported on Web");
      return;
    }

    let subscription;
    Pedometer.isAvailableAsync().then(
      result => setIsPedometerAvailable(String(result)),
      error => setIsPedometerAvailable("Error: " + error)
    );

    subscription = Pedometer.watchStepCount(result => {
      setStepCount(result.steps);
      setCalories(Number((result.steps * 0.04).toFixed(2)));
    });

    return () => subscription && subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Step Tracker</Text>
      <Text>Pedometer available: {isPedometerAvailable}</Text>
      <Text style={styles.steps}>Steps: {stepCount}</Text>
      <Text style={styles.calories}>Calories burned: {calories} kcal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  steps: { fontSize: 20, marginTop: 10 },
  calories: { fontSize: 20, marginTop: 10, color: "green" },
});
