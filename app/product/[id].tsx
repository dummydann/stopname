import React, { useState } from 'react'
import { Stack, useLocalSearchParams } from 'expo-router'
import { Card } from '@/components/ui/card';
import { Image } from '@/components/ui/image';
import { VStack } from '@/components/ui/vstack';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Button, ButtonText } from '@/components/ui/button';
import products from '@/assets/dummy/products.json'
import { Text } from '@/components/ui/text';
import useCart from '@/store/cartStore';
import useKlad from '@/store/kladStore';
import { KeyboardAvoidingView, Platform, TextInput } from 'react-native';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicator, ActionsheetDragIndicatorWrapper } from '@/components/ui/actionsheet';
import { HStack } from '@/components/ui/hstack';
import { FormControl, FormControlLabel, FormControlLabelText } from '@/components/ui/form-control';
import { CreditCardIcon } from 'lucide-react-native';
import { type } from '../../node_modules/react-native-web/dist/cjs/vendor/react-native/TurboModule/RCTExport';

export default function DetailProduct() {

    const [showActionsheet, setShowActionsheet] = React.useState(false)
    const handleClose = () => setShowActionsheet(false)
    const { id } = useLocalSearchParams<{id: string}>();
    const product = products.find((p) => p.id === Number(id));
    const [count, setCount] = useState('');
    // const addProduct = useCart((state) => state.addProduct)
    // const cartItems = useCart((state) => state.items);
    const addKlad = useKlad((state) => state.addKlad)
    const kladItems = useKlad((state) => state.items)
    // console.log(JSON.stringify(kladItems, null, 2));
    
    if(!product){
        return <Text>Product not Found</Text>
    }
    const addToCart = () => {
        addKlad(product, count)
        // addProduct(product)
    }
  return (
    <Box className='flex-1 items-center p-3'>
        <Stack.Screen options={{ title: product.name }} />
        <Card className="p-5 rounded-lg max-w-[960px]">
            <Image
                source={{
                uri: product.image,
                }}
                className="mb-6 h-[240px] w-full rounded-md"
                alt={`${product.image} image`}
                resizeMode="contain"
            />
            <Text className="text-sm font-normal mb-2 text-typography-700">
                {product.name}
            </Text>
            <VStack className="mb-6">
                <Heading size="md" className="mb-4">
                {product.price}
                </Heading>
                <Text size="sm">
                {product.description}
                </Text>
            </VStack>
            <Box className="flex-col sm:flex-row">
                <Button onPress={addToCart} className="px-4 py-2 mr-0 mb-3 sm:mr-3 sm:mb-0 sm:flex-1">
                <ButtonText size="sm">Add to cart</ButtonText>
                </Button>
                <Button
                variant="outline"
                className="px-4 py-2 border-outline-300 sm:flex-1"
                >
                <ButtonText size="sm" className="text-typography-600">
                    Wishlist
                </ButtonText>
                </Button>
                <Button onPress={() => setShowActionsheet(true)}>
                    <ButtonText>Open</ButtonText>
                </Button>
            </Box>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <Actionsheet
        isOpen={showActionsheet}
        onClose={handleClose}
        snapPoints={[22]}
      >
        <KeyboardAvoidingView
          behavior="position"
          style={{
            position: "relative",
            flex: 1,
            justifyContent: "flex-end",
          }}
        >
          <ActionsheetBackdrop />
          <ActionsheetContent className="">
            <ActionsheetDragIndicatorWrapper>
              <ActionsheetDragIndicator />
            </ActionsheetDragIndicatorWrapper>
            <VStack className="w-full pt-5">
              {/* <HStack space="md" className="justify-center items-center">
                <Box className="w-[50px] h-full px-2 border border-solid border-outline-300 rounded-sm">
                  <Image
                    source={{ uri: "https://i.imgur.com/UwTLr26.png" }}
                    resizeMode="contain"
                    className="flex-1"
                  />
                </Box>
                <VStack className="flex-1">
                  <Text className="font-bold">Mastercard</Text>
                  <Text>Card ending in 2345</Text>
                </VStack>
              </HStack> */}
              <FormControl className="mt-9">
                <FormControlLabel>
                  <FormControlLabelText>
                    Count Material
                  </FormControlLabelText>
                </FormControlLabel>
                <Input className="w-full">
                  {/* <InputSlot>
                    <InputIcon as={CreditCardIcon} className="ml-2" />
                  </InputSlot> */}
                  <InputField placeholder="Input count" onChangeText={setCount} value={count} />
                </Input>
                <Button onPress={handleClose} className="mt-3">
                  <ButtonText className="flex-1">Save</ButtonText>
                </Button>
              </FormControl>
            </VStack>
          </ActionsheetContent>
        </KeyboardAvoidingView>
      </Actionsheet>
            </KeyboardAvoidingView>
        </Card>
    </Box>
  )
}