import { Header } from '@/components/layout/Header';
import { SearchInput } from '@/components/ui/inputs/searchInput';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { ProductList } from '../components/product/productList';
import { logout } from '../constants/slices/authSlice';
import { setSearchQuery } from '../constants/slices/productSlice';
import { Product } from '../constants/types';
import { usePersistStore } from '../hooks/usePersistStore';
import { useAppDispatch, useAppSelector } from '../hooks/useStore';

export default function HomeScreen() {
    const { user } = useAppSelector(state => state.auth);
    const { products, searchQuery } = useAppSelector(state => state.products);
    const dispatch = useAppDispatch();
    const router = useRouter();
    const { clearPersistedData } = usePersistStore();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleProductPress = (product: Product) => {
        router.push({
            pathname: '/product-detail' as any,
            params: { productId: product.id }
        });
    };

    const handleAddProduct = () => {
        router.push('/product-new' as any);
    };

    const handleLogout = () => {
        Alert.alert(
            'Çıkış Yap',
            'Çıkış yapmak istediğinizden emin misiniz?',
            [
                { text: 'İptal', style: 'cancel' },
                {
                    text: 'Çıkış Yap',
                    style: 'destructive',
                    onPress: async () => {
                        await clearPersistedData();
                        dispatch(logout());
                        router.replace('/' as any);
                    }
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            {/* ✅ HEADER COMPONENT */}
            <Header
                title="Ürün Listesi"
                subtitle={`Hoş geldiniz, ${user?.email}!`}
                rightAction={{
                    label: 'Çıkış',
                    onPress: handleLogout,
                    variant: 'danger'
                }}
            />

            {/* ✅ SEARCH INPUT COMPONENT */}
            <SearchInput
                value={searchQuery}
                onChangeText={(text) => dispatch(setSearchQuery(text))}
                placeholder="Ürün veya kategori ara..."
            />

            {/* ✅ PRODUCT LIST COMPONENT */}
            <ProductList
                products={filteredProducts}
                onProductPress={handleProductPress}
            />

            {/* ✅ YENİ ÜRÜN BUTONU */}
            <TouchableOpacity style={styles.addButton} onPress={handleAddProduct}>
                <Text style={styles.addButtonText}>+ Yeni Ürün</Text>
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
    addButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    addButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});