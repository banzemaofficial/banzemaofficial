import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ExpensesScreen from '../features/home/ExpensesScreen';
import PortfolioScreen from '../features/portfolio/PortfolioScreen';
import AccountsScreen from '../features/accounts/AccountsScreen';

const Tab = createBottomTabNavigator();

export default function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0f766e',
        tabBarInactiveTintColor: '#64748b',
        tabBarIcon: ({ color, size }) => {
          const iconName =
            route.name === 'المصروفات' ? 'wallet' : route.name === 'المحفظة' ? 'analytics' : 'card';
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="المصروفات" component={ExpensesScreen} />
      <Tab.Screen name="المحفظة" component={PortfolioScreen} />
      <Tab.Screen name="الحسابات" component={AccountsScreen} />
    </Tab.Navigator>
  );
}