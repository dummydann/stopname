import { FlatList, Pressable, useWindowDimensions, View } from 'react-native';
import products from '../assets/dummy/products.json'
import ProductListItem from '../components/ProductListItem'
import { Button, ButtonText } from '@/components/ui/button';
import { Link } from 'expo-router';
import { Card } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { useBreakpointValue } from '@/components/ui/utils/use-break-point-value';


export default function App() {
  const numColumns = useBreakpointValue({
    default: 2,
    sm: 3,
    xl: 4
  });
  return (
    <FlatList
        key={numColumns}
        data={products}
        numColumns={numColumns}
        contentContainerClassName='gap-2 max-w-[960px] mx-auto w-full p-3'
        columnWrapperClassName='gap-2'
        renderItem={({item}) => <ProductListItem product={item} />}   
    />
  );
}