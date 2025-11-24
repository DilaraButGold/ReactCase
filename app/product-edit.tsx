// app/product-edit.tsx
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/ui/buttons/Button';
import { ControlledFormInput } from '../components/ui/forms/Formİnput';
import { updateProduct } from '../constants/slices/productSlice';
import { ProductFormData, productSchema } from '../constants/validation';
import { useAppDispatch, useAppSelector } from '../hooks/useStore';

export default function ProductEditScreen() {
    const { productId } = useLocalSearchParams();
    const { products } = useAppSelector(state => state.products);
    const dispatch = useAppDispatch();
    const router = useRouter();

    const product = products.find(p => p.id === productId);

    const { control, handleSubmit, reset, formState: { errors } } = useForm<ProductFormData>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: '',
            category: '',
            price: '',
            stock: ''
        }
    });

    // ✅ MEVCUT ÜRÜN BİLGİLERİNİ FORMA DOLDUR
    useEffect(() => {
        if (product) {
            reset({
                name: product.name,
                category: product.category,
                price: product.price.toString(),
                stock: product.stock.toString()
            });
        }
    }, [product, reset]);

    const onSubmit = (data: ProductFormData) => {
        if (!product) return;

        const updatedProduct = {
            ...product,
            name: data.name,
            category: data.category,
            price: parseFloat(data.price),
            stock: parseInt(data.stock)
        };

        dispatch(updateProduct(updatedProduct));
        router.back();
    };

    if (!product) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Ürün bulunamadı!</Text>
                <Button
                    title="Geri Dön"
                    onPress={() => router.back()}
                />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Ürünü Düzenle</Text>

            <ControlledFormInput
                control={control}
                name="name"
                label="Ürün Adı *"
                errors={errors}
                textInputProps={{
                    placeholder: "Ürün adını giriniz"
                }}
            />

            <ControlledFormInput
                control={control}
                name="category"
                label="Kategori *"
                errors={errors}
                textInputProps={{
                    placeholder: "Kategori giriniz"
                }}
            />

            <ControlledFormInput
                control={control}
                name="price"
                label="Fiyat *"
                errors={errors}
                textInputProps={{
                    placeholder: "Fiyat giriniz",
                    keyboardType: "numeric",
                }}
            />

            <ControlledFormInput
                control={control}
                name="stock"
                label="Stok *"
                errors={errors}
                textInputProps={{
                    placeholder: "Stok miktarını giriniz",
                    keyboardType: "numeric",
                }}
            />

            <Button
                title="Güncelle"
                onPress={handleSubmit(onSubmit)}
            />

            <Button
                title="İptal"
                variant="secondary"
                onPress={() => router.back()}
            />
        </ScrollView>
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
        marginBottom: 30,
        textAlign: 'center',
    },
    errorText: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 20,
        color: '#666',
    },
});