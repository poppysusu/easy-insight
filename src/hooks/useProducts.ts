import { useState, useEffect, useCallback } from 'react'
import { getProducts, saveProduct, deleteProduct as removeProduct, type Product } from '@/lib/storage'

export function useProducts(status?: 'completed' | 'analyzing' | 'failed') {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(() => {
    setLoading(true)
    setError(null)
    try {
      let data = getProducts()
      if (status) {
        data = data.filter(p => p.status === status)
      }
      setProducts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }, [status])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const addProduct = useCallback((product: Product) => {
    saveProduct(product)
    fetchProducts()
  }, [fetchProducts])

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    const existing = getProducts().find(p => p.id === id)
    if (existing) {
      saveProduct({ ...existing, ...updates })
      fetchProducts()
    }
  }, [fetchProducts])

  const deleteProduct = useCallback((id: string) => {
    removeProduct(id)
    fetchProducts()
  }, [fetchProducts])

  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    refetch: fetchProducts,
  }
}