import { router } from 'expo-router'
import React from 'react'
import { Button, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const SignIn = () => {
  return (
    <SafeAreaView>
      <Text>Sign-in</Text>
      <Button title='go to sign-up' onPress={() =>router.replace("/(auth)/sign-up")}/>
    </SafeAreaView>
  )
}

export default SignIn