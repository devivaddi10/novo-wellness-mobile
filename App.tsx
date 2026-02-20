import React from "react"
import { Provider } from "react-redux"
import { StyleSheet } from "react-native"
import { store } from "./src/store/Store"
import { enableScreens } from "react-native-screens"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import  RootNavigator  from "./src/navigation/RootNavigator"
import 'react-native-reanimated'
import 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import  ErrorBoundary  from "./src/components/ErrorBoundary"
import { ThemeProvider } from "./src/context/ThemeContext"

enableScreens()

const App = () => {
  return (
    <GestureHandlerRootView style={styles.root}>
      <ErrorBoundary>
        <Provider store={store}>
          <ThemeProvider>
            <SafeAreaProvider>
              <RootNavigator />
            </SafeAreaProvider>
          </ThemeProvider>
        </Provider>
      </ErrorBoundary>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
})

export default App
