import React from 'react'
import "@/global.css";
import { Link, Slot, Stack, Tabs, useRouter } from 'expo-router'
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { LogOut, ShoppingCart, User } from 'lucide-react-native';
import { Icon } from '@/components/ui/icon';
import { Alert, Pressable } from 'react-native';
import { Text } from '@/components/ui/text';
import useCart from '@/store/cartStore';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuth } from '@/store/authStore';
import { logout } from '@/api/auth';
import useKlad from '@/store/kladStore';

const queryClient = new QueryClient()

export default function RootLayout() {
  // const cartItemsNum = useKlad((s) => s.items.length);
  const isLoggedIn = useAuth((s) => !!s.token);
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await logout(); // ini panggil API logout + clear store
      router.replace('/login'); // redirect ke halaman login
    } catch (err) {
      Alert.alert('Logout Gagal', 'Silakan coba lagi.');
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <GluestackUIProvider mode="light">
          <Stack screenOptions={{ 
            headerRight: () => (
              // cartItemsNum > 0 && (
              <Link href="/cart" asChild>
                <Pressable className='flex-row gap-2'>
                  <Icon as={ShoppingCart} />
                  {/* <Text>{cartItemsNum}</Text> */}
                </Pressable>
              </Link>
              // )
            ),
            
          }}
          >
              <Stack.Screen name="index" options={{ title: 'Shop', headerLeft: () => (
              !isLoggedIn ? (<Link href="/login" asChild>
                <Pressable className='flex-row gap-2'>
                  <Icon as={User} />
                </Pressable>
              </Link>) :(
                <Pressable onPress={handleLogout} className='flex-row gap-2'>
                  <Icon as={LogOut} />
                </Pressable>
              )
            ) }} />
              <Stack.Screen name="product/[id]" />
          </Stack>
      </GluestackUIProvider>
    </QueryClientProvider>
  )
}