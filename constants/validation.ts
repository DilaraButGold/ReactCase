import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().email('Geçerli bir email adresi giriniz'),
    password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır'),
});

export const productSchema = z.object({
    name: z.string().min(1, 'Ürün adı zorunludur'),
    category: z.string().min(1, 'Kategori zorunludur'),
    price: z.string().min(1, 'Fiyat zorunludur'),
    stock: z.string().min(1, 'Stok zorunludur'),
});

export type ProductFormData = {
    name: string;
    category: string;
    price: string;
    stock: string;
};

export type LoginFormData = z.infer<typeof loginSchema>;


// Kullanıcı giriş doğrulaması için şema
// Ürün ekleme/güncelleme doğrulaması için şema
// Form verileri için TypeScript tipleri
// Giriş formu verileri için TypeScript tipleri
