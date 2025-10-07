// Princy Jaiswal
import Ionicons from '@expo/vector-icons/Ionicons'; // Here is the code for importing Icons for tabs
import { Tabs } from 'expo-router'; // Here is the code fo importing Tab navigation from expo-router

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{ //Creating style for component.
        tabBarActiveTintColor: '#ffd33d', 
        headerStyle: { backgroundColor: '#25292e' }, 
        headerShadowVisible: false, 
        headerTintColor: '#fff', 
        tabBarStyle: { backgroundColor: '#25292e' }, 
      }}
    >
      {/* Home Tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
          ),
        }}
      />

      {/* About Tab */}
      <Tabs.Screen
        name="about"
        options={{
          title: 'About',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'information-circle' : 'information-circle-outline'}
              color={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
