import CustomButton from '@/components/CustomButton'
import InputField from '@/components/InputField'
import OAuth from '@/components/OAuth'
import { icons, images } from '@/constants'
import { fetchAPI } from '@/lib/fetch'
import { useSignUp } from '@clerk/clerk-expo'
import { Link, router } from 'expo-router'
import React, { useState } from 'react'
import { Text, ScrollView, View, Image, Alert } from 'react-native'
import { ReactNativeModal } from 'react-native-modal'

const SignUp = () => {

  const { isLoaded, signUp, setActive } = useSignUp()
  const [verification, setVerification] = useState({
    state: 'default',
    error: '',
    code: ''
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const onSignUp = async () => {

    if (!isLoaded) return

    // Start sign-up process using email and password provided
    try {
      await signUp.create({
        emailAddress: form.email,
        password: form.password,
      })

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })

      // Set 'pendingVerification' to true to display second form
      // and capture OTP code
      setVerification({
        ...verification,
        state: 'pending'
      })
    } catch (err: any) {
      Alert.alert('Error', err.errors[0].longMessage)
    }
  }
  // Handle submission of verification form
  const onVerifyPress = async () => {
    if (!isLoaded) return

    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code: verification.code,
      })

      // If verification was completed, set the session to active
      // and redirect the user
      if (signUpAttempt.status === 'complete') {
        await fetchAPI('/(api)/user', {
          method: 'POST',
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            clerkId: signUpAttempt.createdUserId
          })
        })
        await setActive({ session: signUpAttempt.createdSessionId })
        setVerification({ ...verification, state: 'succes' })
      } else {
        setVerification({
          ...verification,
          state: 'failed',
          error: 'Verification Failed'
        })
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }
  }

  return (
    <ScrollView className='flex-1 bg-white'>
      <View className='flex-1 bg-white'>
        <View className='relative w-full h-[250px]'>
          <Image source={images.signUpCar} className='z-0 w-full h-[250px]' />
          <Text className='text-2xl text-black font-JakartaSemiBold absolute bottom-5 left-5'>Create Your Account</Text>
        </View>
        <View className='p-5'>
          <InputField label='name' placeholder='Enter your name'
            icon={icons.person} value={form.name} onChangeText={(value) => setForm({ ...form, name: value })}
          />
          <InputField label='Email' placeholder='Enter your email'
            icon={icons.email} value={form.email} onChangeText={(value) => setForm({ ...form, email: value })}
          />
          <InputField label='Password' placeholder='Enter your password'
            icon={icons.lock} value={form.password} onChangeText={(value) => setForm({ ...form, password: value })}
            secureTextEntry={true}
          />
          <CustomButton title='Sign Up' onPress={onSignUp} className='mt-6' textVariant='white' />

          <OAuth />

          {/* Auth */}
          <Link href='/sign-in' className='text-lg text-center text-general-200 mt-10'>
            <Text>Already have an account?</Text>
            <Text className='text-primary-500'> Log In</Text>
          </Link>
        </View>

        <ReactNativeModal isVisible={verification.state === 'pending'} onModalHide={() => setVerification({ ...verification, state: 'success' })}>
          <View className='bg-white px-7 py-9 rounded-2xl min-h-[300px]'>
            <Text className='text-2xl font-JakartaExtraBold mb-2'>Verification</Text>
            <Text className='font-Jakarta mb-5'>We've sent a verification code to {form.email}</Text>
            <InputField label='Code' icon={icons.lock} placeholder='12345' value={verification.code} keyboardType='numeric' onChangeText={(code) =>
              setVerification({ ...verification, code })
            } />

            {verification.error && (
              <Text className='text-red-500 text-sm mt-1'>{verification.error}</Text>
            )}

            <CustomButton title='Verify Email' onPress={onVerifyPress} className='mt-5 bg-success-500' textVariant='white' />
          </View>
        </ReactNativeModal>

        <ReactNativeModal isVisible={verification.state === 'success'}>
          <View className='bg-white px-7 py-9 rounded-2xl min-h-[300px]'>
            <Image source={images.check} className='w-[110px] h-[110px] mx-auto my-5' />
            <Text className='text-3xl font-JakartaBold text-center'>Verified</Text>
            <Text className='text-base to-gray-400 font-Jakarta text-center mt-4'>
              You have successfully verified your account
            </Text>
            <CustomButton textVariant='white' title='Browse Home' onPress={() => {
              router.push('/(root)/(tabs)/home')
              setVerification({ ...verification, state: 'default' })
            }}
              className='mt-5 text-white'
            />
          </View>
        </ReactNativeModal>
      </View>
    </ScrollView>
  )
}

export default SignUp