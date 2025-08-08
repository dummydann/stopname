import { FlatList } from 'react-native'
import React from 'react'
import useCart from '@/store/cartStore'
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Button, ButtonText } from '@/components/ui/button';
import { Redirect, useRouter } from 'expo-router';
import { createOrder } from '@/api/orders';
import { useMutation } from '@tanstack/react-query';
import useKlad from '@/store/kladStore';

export default function cart() {
    // const items = useCart((state) => state.items);
    // const resetCart = useCart((state) => state.resetCart)
    const item = useKlad((s) => s.item);
    
    const resetCart = useKlad((s) => s.resetCart)
    const router = useRouter();

    const createOrderMutation = useMutation({
        mutationFn: () => createOrder({
            pid_id: 1,
            check_category: 1,
            qty: item.quantity,
            notes: 'Sesuai',
            status: 'positif'
        }),
            // createOrder(
            //     items.map((item) => ({
            //         productId: 1,
            //         quantity: 1,
            //         price: 300
            //     }))
            // ),
            onSuccess: (data) => {
                console.log('data klad berhasil dilakukan');
                resetCart()
            },
            onError: (error) => {
                console.log(error);
            }
    });

    const onCheckout = async () => {
        createOrderMutation.mutate()
    }

    const notReady = async() => {
        router.replace('/')
    }
    if(!item.product){
        return 
        <HStack className='bg-white p-3'>
            <Button onPress={notReady}>
                <ButtonText>
                        Ayo Pilih barang terlebih dahulu
                </ButtonText>
            </Button>
        </HStack>
    }
  return (
    // <FlatList 
    //     data={items}
    //     contentContainerClassName='gap-2 max-w-[960px] w-full mx-auto'
    //     renderItem={({item}) => (
    //         <HStack className='bg-white p-3'>
    //             <VStack space='sm'>
    //                 <Text bold>{item.product.name}</Text>
    //                 <Text>$ {item.product.price}</Text>
    //             </VStack>
    //             <Text className='ml-auto'>{item.quantity}</Text>
    //         </HStack>
    //     )}
    //     ListFooterComponent={()=>(
    //         <Button onPress={onCheckout}>
    //             <ButtonText>
    //                 Checkout
    //             </ButtonText>
    //         </Button>
    //     )}
    // />
    <HStack className='bg-white p-3'>
        <VStack space='sm'>
            <Text bold>{item.product.name}</Text>
            <Text>quantity count: {item.quantity}</Text>
        </VStack>
        {/* <Text className='ml-auto'>{item.quantity}</Text> */}
        <Button onPress={onCheckout}>
            <ButtonText>
                    Checkout
             </ButtonText>
            </Button>
    </HStack>
  )
}