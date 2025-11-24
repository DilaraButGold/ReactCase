import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Product } from '../../constants/types';
import { EmptyState } from '../ui/feedback/EmptyState';
import { ProductCard } from './ProductCard';

interface ProductListProps {
    products: Product[];
    onProductPress: (product: Product) => void;
    emptyMessage?: string;
    emptySubMessage?: string;
}

export const ProductList: React.FC<ProductListProps> = ({
    products,
    onProductPress,
    emptyMessage = 'Henüz ürün bulunmuyor',
    emptySubMessage = 'Yeni ürün eklemek için butona tıklayın'
}) => {
    if (products.length === 0) {
        return (
            <EmptyState
                message={emptyMessage}
                subMessage={emptySubMessage}
            />
        );
    }

    return (
        <FlatList
            data={products}
            renderItem={({ item }) => (
                <ProductCard
                    product={item}
                    onPress={onProductPress}
                />
            )}
            keyExtractor={(item) => item.id}
            style={styles.list}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    list: {
        flex: 1,
    },
});