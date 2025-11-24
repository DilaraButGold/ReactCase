import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { deleteProduct } from '../constants/slices/productSlice';
import { useAppDispatch, useAppSelector } from '../hooks/useStore';

export default function ProductDetailScreen() {
    const { productId } = useLocalSearchParams();
    const { products } = useAppSelector(state => state.products);
    const dispatch = useAppDispatch();
    const router = useRouter();

    const product = products.find(p => p.id === productId);

    const handleEdit = () => {
        if (!product) return;
        router.push(`/product-edit?productId=${product.id}`);
    };

    const handleDelete = () => {
        if (!product) return;

        Alert.alert(
            'Ürünü Sil',
            'Bu ürünü silmek istediğinizden emin misiniz?',
            [
                { text: 'İptal', style: 'cancel' },
                {
                    text: 'Sil',
                    style: 'destructive',
                    onPress: () => {
                        dispatch(deleteProduct(product.id));
                        router.back();
                    }
                }
            ]
        );
    };

    if (!product) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Ürün bulunamadı!</Text>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Text style={styles.backButtonText}>Geri Dön</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ürün Detayı</Text>

            <View style={styles.productInfo}>
                <Text style={styles.label}>Ürün Adı:</Text>
                <Text style={styles.value}>{product.name}</Text>

                <Text style={styles.label}>Kategori:</Text>
                <Text style={styles.value}>{product.category}</Text>

                <Text style={styles.label}>Fiyat:</Text>
                <Text style={styles.value}>${product.price}</Text>

                <Text style={styles.label}>Stok:</Text>
                <Text style={styles.value}>{product.stock}</Text>
            </View>

            <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
                <Text style={styles.buttonText}>Düzenle</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                <Text style={styles.deleteButtonText}>Ürünü Sil</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    productInfo: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 8,
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
        color: '#333',
    },
    value: {
        fontSize: 16,
        marginBottom: 15,
        color: '#666',
    },
    editButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 10,
    },
    deleteButton: {
        backgroundColor: '#FF3B30',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    deleteButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    errorText: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 20,
        color: '#666',
    },
    backButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    backButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});