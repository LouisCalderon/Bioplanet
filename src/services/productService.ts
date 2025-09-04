import { supabase, Database } from '@/lib/supabaseClient'

export type Product = Database['public']['Tables']['products']['Row']

export type CreateProductData = Database['public']['Tables']['products']['Insert']
export type UpdateProductData = Database['public']['Tables']['products']['Update']

export const productService = {
  // Obtener todos los productos
  async getProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Product[]
  },

  // Obtener un producto por ID
  async getProductById(id: string) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data as Product
  },

  // Obtener productos por categoría
  async getProductsByCategory(category: string) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Product[]
  },

  // Crear un nuevo producto
  async createProduct(productData: CreateProductData) {
    const { data, error } = await supabase
      .from('products')
      .insert(productData)
      .select()
      .single()
    
    if (error) throw error
    return data as Product
  },

  // Actualizar un producto
  async updateProduct(id: string, productData: UpdateProductData) {
    const { data, error } = await supabase
      .from('products')
      .update(productData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data as Product
  },

  // Eliminar un producto
  async deleteProduct(id: string) {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Buscar productos por nombre
  async searchProducts(query: string) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .ilike('name', `%${query}%`)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Product[]
  },
}
