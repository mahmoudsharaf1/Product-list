import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, TextInput, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { styles } from './styles';
import { products } from '../../utils/product';
import { ProductItem } from '../../components';
import { Product, SortState } from '../../types/products';
import { Text } from '../../../../components';
import { colors } from '../../../../theme/colors';



export const ProductListScreen = () => {
  const [isSelected, setIsSelected] = useState<number[]>([]);
  const { width, height } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortState, setSortState] = useState<SortState>('none');
  const [allProducts, setAllProducts] = useState(products);

  // check if the device in landscape mode or portrait
  const isLandscape = width > height;
  const numColumns = isLandscape ? 2 : 1;


  const toggleSelect = useCallback((id: number) => {
    setIsSelected(prevSelectedIds => {
      if (prevSelectedIds.includes(id)) {
        return prevSelectedIds.filter(itemId => itemId !== id);
      }
      return [...prevSelectedIds, id];
    });
  }, []);

  const handleSort = () => {
    setSortState(prev => {
      switch (prev) {
        case 'none':
          return 'asc';
        case 'asc':
          return 'desc';
        default:
          return 'none';
      }
    });
  };

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...allProducts];
    if (searchQuery.trim().length >= 3) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    switch (sortState) {
      case 'asc':
        return result.sort((a, b) => a.price - b.price);
      case 'desc':
        return result.sort((a, b) => b.price - a.price);
      default:
        return result;
    }
  }, [searchQuery, sortState, allProducts]);


  const deleteSelected = () => {
    setAllProducts(prev => prev.filter(product => !isSelected.includes(product.id)));
    setIsSelected([]);
  };


  const renderProductItem = useCallback(
    ({ item }: { item: Product }) => (
      <ProductItem
        product={item}
        isSelected={isSelected.includes(item.id)}
        onPress={() => toggleSelect(item.id)}
        isLandscape={isLandscape}
      />
    ),
    [isSelected, toggleSelect, isLandscape],
  )
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.body}>
        <Text size={24} weight='700' style={styles.title}>Product List</Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder="Search..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.palette.gray}
            autoCapitalize='none'
            autoCorrect={false}
            clearButtonMode='always'
          />
          <TouchableOpacity onPress={handleSort}>
            <MaterialCommunityIcons
              name={
                sortState == 'asc'
                  ? 'sort-ascending'
                  : sortState === 'desc'
                    ? 'sort-descending'
                    : 'sort'
              } size={24}
            />
          </TouchableOpacity>

        </View>

        <FlatList
          data={filteredAndSortedProducts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderProductItem}
          contentContainerStyle={styles.flatList}
          showsVerticalScrollIndicator={false}
          key={`${numColumns}-${width}`}
          numColumns={numColumns}
          columnWrapperStyle={isLandscape ? styles.columnWrapper : undefined}
          extraData={isLandscape}
          ListEmptyComponent={<Text>No products found</Text>}
        />
      </View>
      {isSelected.length > 0 && (
        <TouchableOpacity
          style={styles.button}
          onPress={deleteSelected}
        >
          <Text style={{ color: 'white' }}>Delete Selected ({isSelected.length})</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};