import { useState, useEffect } from 'react';
import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc, query, where, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  gender: string;
  category: string;
  images: string[];
  createdAt: Timestamp | number;
}

const COLLECTION_NAME = 'products';

export function useProducts(category?: string, gender?: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let q = query(collection(db, COLLECTION_NAME));
    
    if (category && category !== 'all') {
      // Map URL params to exact category names
      const categoryMap: Record<string, string> = {
        'chains': 'Chains',
        'rings': 'Rings',
        'bracelets': 'Bracelets',
        'earrings': 'Earrings',
        'watches': 'Watches',
        'teeth-clips': 'Teeth Clips'
      };
      
      q = query(q, where('category', '==', categoryMap[category] || category));
    }
    
    if (gender && gender !== 'All') {
      q = query(q, where('gender', '==', gender));
    }

    getDocs(q)
      .then((snapshot) => {
        const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(prods);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching products", err);
        setLoading(false);
      });
  }, [category, gender]);

  return { products, loading };
}

export function useProduct(id?: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    getDoc(doc(db, COLLECTION_NAME, id))
      .then((docSnap) => {
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching product", err);
        setLoading(false);
      });
  }, [id]);

  return { product, loading };
}

export const createProduct = async (productData: Omit<Product, 'id' | 'createdAt'>) => {
  return addDoc(collection(db, COLLECTION_NAME), {
    ...productData,
    createdAt: Timestamp.now()
  });
};

export const updateProduct = async (id: string, productData: Partial<Product>) => {
  return updateDoc(doc(db, COLLECTION_NAME, id), productData);
};

export const deleteProduct = async (id: string) => {
  return deleteDoc(doc(db, COLLECTION_NAME, id));
};
