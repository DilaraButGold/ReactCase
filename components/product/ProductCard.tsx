import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Product } from '../../constants/types';

interface ProductCardProps {
    product: Product;
    onPress: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => onPress(product)}
        >
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.category}>{product.category}</Text>
            <Text style={styles.price}>${product.price}</Text>
            <Text style={styles.stock}>Stok: {product.stock}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#007AFF',
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    category: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#007AFF',
    },
    stock: {
        fontSize: 14,
        color: '#888',
    },
});