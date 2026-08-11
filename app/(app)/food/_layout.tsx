import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
export default function FoodLayout() {
return (
	 <Tabs screenOptions={{ tabBarActiveTintColor: 'brown', tabBarInactiveTintColor: 'grey' }}>
      <Tabs.Screen name="home"
          options={{ title: 'Home', 
          tabBarIcon: ({ color }) => <Ionicons name="home" color={color} size={24} />
        }}
      />
      <Tabs.Screen name="promo"
          options={{ title: 'Promo',
          tabBarIcon: ({ color }) => <Ionicons name="happy" color={color} size={24} />
        }}
      />
      <Tabs.Screen name="order"
          options={{ title: 'Order',
          tabBarIcon: ({ color }) => <Ionicons name="cart" color={color} size={24} />
        }}
      />
    </Tabs>

);
}
