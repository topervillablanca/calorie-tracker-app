import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="dashboardScreen"
        options={{ title: "Dashboard" }}
      />
      {/* You can add more tabs here later */}
    </Tabs>
  );
}
