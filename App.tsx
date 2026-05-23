/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React from "react";
import { Text } from "react-native";
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaView } from "react-native-safe-area-context";
import { enableScreens } from 'react-native-screens';

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ScreenContextProvider } from "./src/services/Context";
import Navigation from "./src/services/Navigation";
import { Colors } from "./src/thems/Colors";

const queryClient = new QueryClient();
const App = () => {
  enableScreens(false);
  return (
     <GestureHandlerRootView>
        <QueryClientProvider client={queryClient}>
          <ScreenContextProvider>
            <Navigation />
          </ScreenContextProvider>
           </QueryClientProvider>
    </GestureHandlerRootView>
  );
};

export default App;
