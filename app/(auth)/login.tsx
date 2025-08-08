import { Button, ButtonText } from "@/components/ui/button";
import { FormControl } from "@/components/ui/form-control";
import { Heading } from "@/components/ui/heading";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icon";
import React, { useState } from "react";
import { Redirect, Stack } from "expo-router";
import { HStack } from "@/components/ui/hstack";
import { useMutation } from "@tanstack/react-query";
import { login } from "@/api/auth";
import { useAuth } from "@/store/authStore";
	
export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const setUser = useAuth((s) => s.setUser)
    const setToken = useAuth((s) => s.setToken)
    const isLoggedIn = useAuth((s) => !!s.token)

    const loginMutation = useMutation({
        mutationFn: () => login(email, password),
        onSuccess: (data) =>  {
            console.log('success: ', data);
            if(data.user && data.access_token){
                setUser(data.user);
                setToken(data.access_token);
            }
        },
        onError: (error) => {
            console.log('error: ', error);
        }
    })

    const handleState = () => {
    setShowPassword((showState) => {
        return !showState;
    });
    };

    if(isLoggedIn){
        return <Redirect href={'/'} />
    }

    return (
    <FormControl isInvalid={loginMutation.error} className="p-4 border rounded-lg border-outline-300 bg-white m-2">
        <Stack.Screen options={{ title: 'Login' }} />
        <VStack space="xl">
        <Heading className="text-typography-900 pt-3">Login</Heading>
        <VStack space="xs">
            <Text className="text-typography-500">Email</Text>
            <Input className="min-w-[250px]">
            <InputField type="text" onChangeText={setEmail} value={email} />
            </Input>
        </VStack>
        <VStack space="xs">
            <Text className="text-typography-500">Password</Text>
            <Input className="text-center">
            <InputField type={showPassword ? "text" : "password"} onChangeText={setPassword} value={password} />
            <InputSlot className="pr-3" onPress={handleState}>
                <InputIcon
                as={showPassword ? EyeIcon : EyeOffIcon}
                />
            </InputSlot>
            </Input>
        </VStack>
        <HStack space="sm">
            <Button
                className="flex-1"
                variant="outline"
            >
                <ButtonText>Sign Up</ButtonText>
            </Button>
            <Button
                className="flex-1"
                onPress={() => loginMutation.mutate()}
            >
                <ButtonText>Sign In</ButtonText>
            </Button>
        </HStack>
        </VStack>
    </FormControl>
    );
}