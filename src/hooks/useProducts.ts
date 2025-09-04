import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { productService, Product, CreateProductData, UpdateProductData } from '@/services/productService'

// Hook para obtener todos los productos
export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: productService.getProducts,
    staleTime: 5 * 60 * 1000, // 5 minutos
  })
}

// Hook para obtener un producto por ID
export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProductById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  })
}

// Hook para obtener productos por categoría
export function useProductsByCategory(category: string) {
  return useQuery({
    queryKey: ['products', 'category', category],
    queryFn: () => productService.getProductsByCategory(category),
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
  })
}

// Hook para buscar productos
export function useSearchProducts(query: string) {
  return useQuery({
    queryKey: ['products', 'search', query],
    queryFn: () => productService.searchProducts(query),
    enabled: query.length > 0,
    staleTime: 2 * 60 * 1000, // 2 minutos para búsquedas
  })
}

// Hook para crear un producto
export function useCreateProduct() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (productData: CreateProductData) => productService.createProduct(productData),
    onSuccess: () => {
      // Invalidar y refetch la lista de productos
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}

// Hook para actualizar un producto
export function useUpdateProduct() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, productData }: { id: string; productData: UpdateProductData }) =>
      productService.updateProduct(id, productData),
    onSuccess: (updatedProduct) => {
      // Actualizar el cache del producto específico
      queryClient.setQueryData(['product', updatedProduct.id], updatedProduct)
      // Invalidar la lista de productos
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}

// Hook para eliminar un producto
export function useDeleteProduct() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (id: string) => productService.deleteProduct(id),
    onSuccess: (_, deletedId) => {
      // Remover el producto del cache
      queryClient.removeQueries({ queryKey: ['product', deletedId] })
      // Invalidar la lista de productos
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}
