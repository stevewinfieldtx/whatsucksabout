import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, TouchableOpacity } from 'react-native';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import { colors, spacing } from './src/styles/theme';
import { config, shared } from './src/config/appConfig';

import HomeScreen from './src/screens/HomeScreen';
import TopicListScreen from './src/screens/TopicListScreen';
import ContentViewScreen from './src/screens/ContentViewScreen';
import SignInScreen from './src/screens/SignInScreen';
import PaywallScreen from './src/screens/PaywallScreen';
import SubmitScreen from './src/screens/SubmitScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({ icon, focused }) => (
  <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.5 }}>{icon}</Text>
);

function SettingsScreen({ navigation }) {
  const { user, isSubscriber, signOut, viewCount } = useAuth();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgDark, padding: spacing.lg, paddingTop: 80 }}>
      <Text style={{ fontSize: 28, fontWeight: '700', color: colors.textPrimary, marginBottom: spacing.lg }}>
        Settings
      </Text>

      <View style={{ backgroundColor: colors.bgCard, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md }}>
        <Text style={{ fontSize: 14, color: colors.textMuted, marginBottom: spacing.sm }}>Account</Text>
        {user ? (
          <>
            <Text style={{ fontSize: 16, color: colors.textPrimary }}>{user.email}</Text>
            <Text style={{ fontSize: 14, color: isSubscriber ? colors.primary : colors.textMuted, marginTop: 4 }}>
              {isSubscriber ? '✓ Subscriber' : 'Free Account'}
            </Text>
          </>
        ) : (
          <Text style={{ fontSize: 16, color: colors.textSecondary }}>
            {viewCount}/{shared.freeViewLimit} free views used
          </Text>
        )}
      </View>

      {!isSubscriber && (
        <TouchableOpacity
          style={{ backgroundColor: colors.bgCard, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md }}
          onPress={() => navigation.navigate('Paywall')}
        >
          <Text style={{ fontSize: 16, color: colors.primary }}>Upgrade to Premium →</Text>
        </TouchableOpacity>
      )}

      <View style={{ backgroundColor: colors.bgCard, borderRadius: 12, padding: spacing.lg, marginBottom: spacing.md }}>
        <Text style={{ fontSize: 14, color: colors.textMuted, marginBottom: spacing.sm }}>Also check out</Text>
        <Text style={{ fontSize: 16, color: colors.textPrimary }}>{config.otherAppName}</Text>
        <Text style={{ fontSize: 14, color: colors.textSecondary, marginTop: 4 }}>
          {isSubscriber ? 'Add for just ' + shared.pricing.addon + '!' : 'Available on App Store'}
        </Text>
      </View>

      {user && (
        <TouchableOpacity
          style={{ backgroundColor: colors.bgCard, borderRadius: 12, padding: spacing.lg }}
          onPress={signOut}
        >
          <Text style={{ fontSize: 16, color: colors.error }}>Sign Out</Text>
        </TouchableOpacity>
      )}

      <View style={{ marginTop: 'auto', alignItems: 'center', paddingBottom: spacing.lg }}>
        <Text style={{ color: colors.textMuted, fontSize: 12 }}>{config.appName} v1.0.0</Text>
      </View>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bgCard,
          borderTopColor: colors.border,
          paddingTop: 8,
          paddingBottom: 24,
          height: 80,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 12, marginTop: 4 },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Browse',
          tabBarIcon: ({ focused }) => <TabIcon icon={config.copy.listEmoji} focused={focused} />,
        }}
      />
      <Tab.Screen
        name="SubmitTab"
        component={SubmitScreen}
        options={{
          tabBarLabel: 'Submit',
          tabBarIcon: ({ focused }) => <TabIcon icon="✍️" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ focused }) => <TabIcon icon="⚙️" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="TopicList" component={TopicListScreen} />
      <Stack.Screen name="ContentView" component={ContentViewScreen} options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="SignIn" component={SignInScreen} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Paywall" component={PaywallScreen} options={{ presentation: 'modal' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
