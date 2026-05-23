
import React, {useEffect, useState} from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TouchableOpacity, StyleSheet, Platform, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import DeviceInfo from 'react-native-device-info';
import Feather from "react-native-vector-icons/Feather";
import AntDesign from "react-native-vector-icons/AntDesign";
import Home from '../../pages/Home';
import BusSelection from '../../pages/BusSelection';
import Settings from "../../pages/Settings";
import { Colors } from "../../thems/Colors";

// Create Bottom Tab Navigator
const Tab = createBottomTabNavigator();

const DashStack = () => {
 const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarShowLabel: true,
        headerShown: false,
        keyboardHidesTabBar: true,
        tabBarStyle: [{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,

          height: 60 + insets.bottom,

          paddingBottom: insets.bottom,
          paddingTop: 5,

          backgroundColor: Colors.name.white,

          borderTopWidth: 1,
          borderTopColor: "#E5E5E5",

          elevation: 8,
        },
          { backgroundColor: Colors.name.white,
          },
        ],
        tabBarActiveTintColor: Colors.name.red,
        tabBarInactiveTintColor: Colors.name.grey,
        
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="camera" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Settings"
        component={Settings}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="settings" color={color} size={size} />
          ),
          tabBarLabel: "Settings",
        }}
      />
    </Tab.Navigator>
  );
};

export default DashStack;

// Styles
const styles = StyleSheet.create({
 tabBarStyle: {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,

  height: Platform.OS === "android" ? 70 : 85,

  paddingBottom: Platform.OS === "android" ? 10 : 25,
  paddingTop: 8,

  backgroundColor: Colors.name.white,

  borderTopWidth: 1,
  borderTopColor: "#E5E5E5",

  elevation: 10,
},
  container: {
    position: "absolute",
    bottom: 15,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "transparent", // Ensures no white background
    justifyContent: "center",
    alignItems: "center",
    left: 25,
  },
  plusButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderColor: Colors.name.greyWhite,
    borderWidth: 5,
    backgroundColor: Colors.name.darkBlue,
    justifyContent: "center",
    alignItems: "center",
  },
});

