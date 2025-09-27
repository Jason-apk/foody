import { router } from 'expo-router'
import React from 'react'
import { Button, Text, View } from 'react-native'

const SignUp = () => {
  return (
    <View>
      <Text>SignUp</Text>
            <Button title='go to sign-in' onPress={() =>router.replace("/(auth)/sign-in")}/>
      
    </View>
  )
}

export default SignUp