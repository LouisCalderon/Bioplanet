import { supabase } from '@/lib/supabaseClient'

export const seedData = {
  // Insertar productos de ejemplo
  async insertSampleProducts() {
    const sampleProducts = [
      {
        name: 'Camiseta Sostenible Orgánica',
        description: 'Camiseta hecha de algodón orgánico 100% reciclado, perfecta para el día a día. Diseño minimalista y cómodo.',
        price: 29.99,
        category: 'ropa',
        image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        sizes: ['S', 'M', 'L', 'XL'],
        in_stock: true,
        featured: true
      },
      {
        name: 'Pantalón Denim Ecológico',
        description: 'Pantalón de denim sostenible con certificación GOTS. Corte moderno y duradero.',
        price: 59.99,
        category: 'ropa',
        image_url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
        sizes: ['30', '32', '34', '36'],
        in_stock: true,
        featured: true
      },
      {
        name: 'Bolsa Reutilizable de Yute',
        description: 'Bolsa de compras reutilizable hecha de yute natural. Perfecta para el mercado y el día a día.',
        price: 15.99,
        category: 'accesorios',
        image_url: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400',
        sizes: ['Única'],
        in_stock: true,
        featured: true
      },
      {
        name: 'Zapatos Veganos Sostenibles',
        description: 'Zapatos veganos hechos de materiales sostenibles. Cómodos y elegantes.',
        price: 89.99,
        category: 'calzado',
        image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
        sizes: ['38', '39', '40', '41', '42'],
        in_stock: false,
        featured: false
      },
      {
        name: 'Vestido Sostenible de Lino',
        description: 'Vestido elegante hecho de lino orgánico. Perfecto para ocasiones especiales.',
        price: 79.99,
        category: 'ropa',
        image_url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400',
        sizes: ['XS', 'S', 'M', 'L'],
        in_stock: true,
        featured: true
      },
      {
        name: 'Cartera de Corcho Reciclado',
        description: 'Cartera elegante hecha de corcho reciclado. Diseño único y sostenible.',
        price: 45.99,
        category: 'accesorios',
        image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        sizes: ['Única'],
        in_stock: true,
        featured: false
      },
      {
        name: 'Sudadera con Capucha Orgánica',
        description: 'Sudadera cómoda hecha de algodón orgánico. Perfecta para el clima fresco.',
        price: 49.99,
        category: 'ropa',
        image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400',
        sizes: ['S', 'M', 'L', 'XL'],
        in_stock: true,
        featured: true
      },
      {
        name: 'Cinturón de Cuero Vegano',
        description: 'Cinturón elegante hecho de cuero vegano sostenible. Duradero y ético.',
        price: 35.99,
        category: 'accesorios',
        image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        sizes: ['S', 'M', 'L'],
        in_stock: true,
        featured: false
      }
    ]

    try {
      const { data, error } = await supabase
        .from('products')
        .insert(sampleProducts)
        .select()

      if (error) {
        console.error('Error inserting sample products:', error)
        throw error
      }

      console.log('Sample products inserted successfully:', data)
      return data
    } catch (error) {
      console.error('Failed to insert sample products:', error)
      throw error
    }
  },

  // Verificar si ya existen productos
  async checkIfProductsExist(): Promise<boolean> {
    const { data, error } = await supabase
      .from('products')
      .select('id')
      .limit(1)

    if (error) {
      console.error('Error checking products:', error)
      return false
    }

    return data && data.length > 0
  },

  // Inicializar datos si es necesario
  async initializeData() {
    const productsExist = await this.checkIfProductsExist()
    
    if (!productsExist) {
      console.log('No products found. Inserting sample data...')
      await this.insertSampleProducts()
      console.log('Sample data inserted successfully!')
    } else {
      console.log('Products already exist. Skipping sample data insertion.')
    }
  }
}
