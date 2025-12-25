import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import FastImage from 'react-native-fast-image'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { Product } from '../../types/products';
import { styles } from './styles';
import { colors } from '../../../../theme/colors';
import { Text } from '../../../../components';

export type ProductItemProps = {
    product: Product;
    isSelected: boolean;
    onPress: () => void;
    isLandscape?: boolean;
};

export const ProductItem = (props: ProductItemProps) => {
    const { product, isSelected, onPress, isLandscape } = props;
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[
                styles.card,
                isSelected && styles.selectedCard,
                isLandscape && styles.landscapeCard,
            ]}
        >
            <MaterialIcons
                style={styles.checkbox}
                name={isSelected ? "check-box" : "check-box-outline-blank"}
                size={24}
                color={colors.palette.primary}
            />
            <FastImage
                source={{ uri: product.image }}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.content}>
                <Text size={16} weight='600' numberOfLines={1}>
                    {product.title}
                </Text>
                <Text size={13} color={colors.palette.gray} numberOfLines={1}>
                    {product.description}
                </Text>
                <View style={styles.footer}>
                    <Text weight='700' color={colors.palette.primary}>${product.price}</Text>
                    <Text color={colors.palette.gray} size={11} numberOfLines={1} style={styles.tags}>
                        {product.tags.join(', ')}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};