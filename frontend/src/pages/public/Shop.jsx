import React, { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { getCategories } from '../../services/categoryServices.js'
import { filterProducts, getAllProducts, searchProduct } from '../../services/productServices.js'
import { Link } from 'react-router'
import Loading from '../../components/Loading.jsx'

const Shop = () => {
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')

  const searchBook = async (value) => {
    const products = await searchProduct(value)
    setProducts(products?.data?.products)
  }

  const handleFilterCategory = async (category) => {
    setSelectedCategory(category)
    filterBooks()
  }

  const handleSearch = (e) => {
    e.preventDefault()
    searchBook(search)
  }

  const clearSearch = () => {
    setSearch('')
    searchBook('')
  }

  useEffect(() => {
    const fetchData = async () => {
      const categories = await getCategories()
      setCategories(categories?.data?.categories)

      const products = await getAllProducts()
      setProducts(products?.data?.products)

      setLoading(false)
    }
    fetchData()
  }, [])

  useEffect(() => {
    const filterBooks = async () => {
      if (selectedCategory === 'all') {
        const products = await getAllProducts()
        setProducts(products?.data?.products)
      } else {
        const products = await filterProducts(selectedCategory.id)
        setProducts(products?.data?.products)
      }
    }
    filterBooks()
  }, [selectedCategory])

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading) return <Loading />

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Browse Our Collection
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Discover your next great read from our curated selection of books
            </p>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search books..."
                  className="w-full px-6 py-4 pr-24 text-gray-900 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
                  {search && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="container mx-auto px-6 py-8">
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-3 min-w-max">
            <button
              onClick={() => handleFilterCategory('all')}
              className={`px-6 py-2.5 rounded-full font-medium transition-all whitespace-nowrap ${selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                }`}>
              all
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleFilterCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all whitespace-nowrap ${selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                  }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-6 py-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <Link
              to={`/shop/${product.id}`}
              key={product.id}
              className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Image Container */}
              <div className="aspect-3/4 overflow-hidden bg-gray-100">
                <img
                  src={`${import.meta.env.VITE_IMG_URL}${product.image_url}`}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-lg mb-1 line-clamp-1">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  by {product.author}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xl font-bold text-gray-900">
                    ${product.price}
                  </span>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State - Optional, shows when no products match filters */}
        {products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No products found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Shop