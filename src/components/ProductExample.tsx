'use client'

import { useState } from 'react'
import { useProducts, useCreateProduct, useDeleteProduct } from '@/hooks/useProducts'
import { CreateProductData } from '@/services/productService'

export function ProductExample() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<CreateProductData>({
    name: '',
    description: '',
    price: 0,
    category: '',
    image_url: '',
    sizes: [],
    in_stock: true,
  })

  const { data: products, isLoading, error } = useProducts()
  const createProductMutation = useCreateProduct()
  const deleteProductMutation = useDeleteProduct()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await createProductMutation.mutateAsync(formData)
    setFormData({
      name: '',
      description: '',
      price: 0,
      category: '',
      image_url: '',
      sizes: [],
      in_stock: true,
    })
    setShowForm(false)
  }

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      await deleteProductMutation.mutateAsync(id)
    }
  }

  if (isLoading) {
    return <div className="p-4">Cargando productos...</div>
  }

  if (error) {
    return <div className="p-4 text-red-500">Error: {error.message}</div>
  }

  return (
    <div className="p-4 border rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Productos</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {showForm ? 'Cancelar' : 'Agregar Producto'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nombre</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Categoría</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Precio</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">URL de imagen</label>
              <input
                type="url"
                value={formData.image_url || ''}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Descripción</label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                rows={3}
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.in_stock || false}
                  onChange={(e) => setFormData({ ...formData, in_stock: e.target.checked })}
                  className="mr-2"
                />
                <span className="text-sm font-medium">En stock</span>
              </label>
            </div>
          </div>
          <button
            type="submit"
            disabled={createProductMutation.isPending}
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
          >
            {createProductMutation.isPending ? 'Creando...' : 'Crear Producto'}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {products?.map((product) => (
          <div key={product.id} className="border rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-gray-600 text-sm">{product.description}</p>
                <div className="mt-2 flex gap-4 text-sm">
                  <span className="text-green-600 font-medium">${product.price}</span>
                  <span className="text-blue-600">{product.category}</span>
                  <span className={product.in_stock ? 'text-green-600' : 'text-red-600'}>
                    {product.in_stock ? 'En stock' : 'Sin stock'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleDelete(product.id)}
                disabled={deleteProductMutation.isPending}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 disabled:opacity-50"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
        
        {products?.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            No hay productos disponibles. ¡Agrega el primero!
          </div>
        )}
      </div>

      {createProductMutation.error && (
        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">
          Error: {createProductMutation.error.message}
        </div>
      )}
    </div>
  )
}
