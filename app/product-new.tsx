import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import React from 'react';
import { useForm } from 'react-hook-form';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { Button } from '../components/ui/buttons/Button';
import { ControlledFormInput } from '../components/ui/forms/Formİnput';
import { addProduct } from '../constants/slices/productSlice';
import { Product } from '../constants/types';
import { ProductFormData, productSchema } from '../constants/validation';
import { useAppDispatch } from '../hooks/useStore';

export default function ProductNewScreen() {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const { control, handleSubmit, formState: { errors } } = useForm<ProductFormData>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: '',
            category: '',
            price: '',
            stock: ''
        }
    });

    const onSubmit = (data: ProductFormData) => {
        const newProduct: Product = {
            id: Date.now().toString(),
            name: data.name,
            category: data.category,
            price: parseFloat(data.price) || 0,
            stock: parseInt(data.stock) || 0
        };

        dispatch(addProduct(newProduct));
        router.back();
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Yeni Ürün Ekle</Text>

            {/* ✅ TYPE PROP'LARINI KALDIR - Artık gerek yok */}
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
                title="Ürünü Kaydet"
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
});