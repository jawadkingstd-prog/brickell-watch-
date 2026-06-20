# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
import React, { useState, useMemo } from 'react';
import { Search, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function BrickellWatches() {
  // ============ STATE ============
  const [viewMode, setViewMode] = useState('grid'); // 'grid' ya 'list'
  const [selectedFilter, setSelectedFilter] = useState('new-to-old');
  const [availability, setAvailability] = useState('available'); // 'available' ya 'sold'
  const [searchQuery, setSearchQuery] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ============ MOCK DATA - PRODUCTS ============
  const products = [
    {
      id: 1,
      name: 'Bulgari Serpenti Viper',
      brand: 'Bulgari',
      price: 5200,
      isNew: true,
      availability: 'available',
      images: [
        'https://via.placeholder.com/400x400/8b7355/ffffff?text=Bulgari+Watch+1',
        'https://via.placeholder.com/400x400/a0826d/ffffff?text=Bulgari+Watch+2',
        'https://via.placeholder.com/400x400/9d7b63/ffffff?text=Bulgari+Watch+3'
      ],
      currentImage: 0
    },
    {
      id: 2,
      name: 'Omega Seamaster Blue',
      brand: 'Omega',
      price: 4500,
      isNew: false,
      availability: 'available',
      images: [
        'https://via.placeholder.com/400x400/1a3a52/ffffff?text=Omega+Blue+1',
        'https://via.placeholder.com/400x400/2a4a62/ffffff?text=Omega+Blue+2',
        'https://via.placeholder.com/400x400/1a2a42/ffffff?text=Omega+Blue+3'
      ],
      currentImage: 0
    },
    {
      id: 3,
      name: 'Tag Heuer Carrera Silver',
      brand: 'Tag Heuer',
      price: 3800,
      isNew: false,
      availability: 'available',
      images: [
        'https://via.placeholder.com/400x400/c0a080/ffffff?text=Tag+Heuer+1',
        'https://via.placeholder.com/400x400/b09a70/ffffff?text=Tag+Heuer+2',
        'https://via.placeholder.com/400x400/d0b090/ffffff?text=Tag+Heuer+3'
      ],
      currentImage: 0
    },
    {
      id: 4,
      name: 'Cartier Pasha Stainless',
      brand: 'Cartier',
      price: 6200,
      isNew: false,
      availability: 'available',
      images: [
        'https://via.placeholder.com/400x400/d4d4d4/333333?text=Cartier+1',
        'https://via.placeholder.com/400x400/e0e0e0/333333?text=Cartier+2',
        'https://via.placeholder.com/400x400/c8c8c8/333333?text=Cartier+3'
      ],
      currentImage: 0
    },
    {
      id: 5,
      name: 'Rolex Daytona Gold',
      brand: 'Rolex',
      price: 8500,
      isNew: false,
      availability: 'sold',
      images: [
        'https://via.placeholder.com/400x400/ffd700/333333?text=Rolex+Gold+1',
        'https://via.placeholder.com/400x400/ffed4e/333333?text=Rolex+Gold+2',
        'https://via.placeholder.com/400x400/ffdd30/333333?text=Rolex+Gold+3'
      ],
      currentImage: 0
    },
    {
      id: 6,
      name: 'Patek Philippe Aquanaut',
      brand: 'Patek Philippe',
      price: 9200,
      isNew: true,
      availability: 'available',
      images: [
        'https://via.placeholder.com/400x400/4a7c9e/ffffff?text=Patek+Philippe+1',
        'https://via.placeholder.com/400x400/5a8cae/ffffff?text=Patek+Philippe+2',
        'https://via.placeholder.com/400x400/3a6c8e/ffffff?text=Patek+Philippe+3'
      ],
      currentImage: 0
    },
    {
      id: 7,
      name: 'Breitling Chronomat',
      brand: 'Breitling',
      price: 4200,
      isNew: false,
      availability: 'available',
      images: [
        'https://via.placeholder.com/400x400/1c1c1c/ffffff?text=Breitling+1',
        'https://via.placeholder.com/400x400/2c2c2c/ffffff?text=Breitling+2',
        'https://via.placeholder.com/400x400/0c0c0c/ffffff?text=Breitling+3'
      ],
      currentImage: 0
    },
    {
      id: 8,
      name: 'Tissot PRX',
      brand: 'Tissot',
      price: 2800,
      isNew: false,
      availability: 'available',
      images: [
        'https://via.placeholder.com/400x400/696969/ffffff?text=Tissot+1',
        'https://via.placeholder.com/400x400/808080/ffffff?text=Tissot+2',
        'https://via.placeholder.com/400x400/5a5a5a/ffffff?text=Tissot+3'
      ],
      currentImage: 0
    }
  ];

  // ============ FILTER LOGIC ============
  const filteredProducts = useMemo(() => {
    let result = products;

    // Search filter
    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Availability filter
    if (availability !== 'all') {
      result = result.filter(p => p.availability === availability);
    }

    // Sorting
    if (selectedFilter === 'new-to-old') {
      result = result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (selectedFilter === 'price-low') {
      result = result.sort((a, b) => a.price - b.price);
    } else if (selectedFilter === 'price-high') {
      result = result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchQuery, availability, selectedFilter]);

  // Image carousel handler
  const handleNextImage = (productId) => {
    const product = products.find(p => p.id === productId);
    const nextIndex = (product.currentImage + 1) % product.images.length;
    product.currentImage = nextIndex;
    setCurrentImageIndex({ ...currentImageIndex, [productId]: nextIndex });
  };

  const handlePrevImage = (productId) => {
    const product = products.find(p => p.id === productId);
    const prevIndex = (product.currentImage - 1 + product.images.length) % product.images.length;
    product.currentImage = prevIndex;
    setCurrentImageIndex({ ...currentImageIndex, [productId]: prevIndex });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ============ TOP BANNER ============ */}
      <div className="bg-teal-700 text-white text-center py-3">
        <p className="text-sm">
          Have you tried Brickell Watches App?{' '}
          <a href="#" className="underline hover:text-gray-200">
            Discover now!
          </a>
        </p>
      </div>

      {/* ============ HEADER ============ */}
      <header className="bg-teal-800 text-white py-4 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Top Row */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold">Brickell Watches</h1>
            <div className="hidden md:block">
              <a href="#" className="text-yellow-400 hover:text-yellow-300">
                Sign in or Register
              </a>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search Through Brands Name or Reference No"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 rounded text-gray-800 placeholder-gray-500"
              />
              <button className="absolute right-3 top-3 bg-teal-600 p-2 rounded hover:bg-teal-700">
                <Search size={20} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ============ NAVIGATION ============ */}
      <nav className="bg-teal-800 text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex gap-8 py-0">
          {['Watch Collection', 'Want To Buy', 'Sell a Watch', 'Contact Us', 'FAQs'].map(
            (item, idx) => (
              <button
                key={idx}
                className={`py-4 font-semibold border-b-4 transition ${
                  idx === 0
                    ? 'border-yellow-400 text-white'
                    : 'border-transparent hover:text-yellow-400'
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>
      </nav>

      {/* ============ BREADCRUMB ============ */}
      <div className="bg-white px-4 py-3 border-b border-gray-200">
        <div className="max-w-7xl mx-auto text-sm text-teal-700">Home</div>
      </div>

      {/* ============ MAIN CONTENT ============ */}
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* ============ LEFT SIDEBAR - FILTERS ============ */}
        <aside className="md:col-span-1">
          {/* FILTERS HEADER */}
          <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
            <h2 className="text-xl font-bold text-teal-900 mb-2">Filters</h2>
            <p className="text-gray-600 text-sm">84 brands</p>
          </div>

          {/* VIEW OPTIONS */}
          <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
            <h3 className="font-semibold text-teal-900 mb-3">View Options</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('list')}
                className={`flex-1 py-2 px-3 rounded border transition ${
                  viewMode === 'list'
                    ? 'bg-gray-100 border-teal-700'
                    : 'border-gray-300'
                }`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`flex-1 py-2 px-3 rounded border transition ${
                  viewMode === 'grid'
                    ? 'bg-gray-100 border-teal-700'
                    : 'border-gray-300'
                }`}
              >
                Grid
              </button>
            </div>
          </div>

          {/* AVAILABILITY */}
          <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
            <h3 className="font-semibold text-teal-900 mb-3">Availability</h3>
            <button
              onClick={() => setAvailability('available')}
              className={`w-full text-left py-2 px-3 rounded mb-2 transition border ${
                availability === 'available'
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              ● Available
            </button>
            <button
              onClick={() => setAvailability('sold')}
              className={`w-full text-left py-2 px-3 rounded border transition ${
                availability === 'sold'
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              ⊗ Sold
            </button>
          </div>

          {/* CATEGORY */}
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h3 className="font-semibold text-teal-900 mb-3">Category</h3>
            <button className="text-teal-700 font-semibold text-sm hover:text-teal-900">
              Start
            </button>
          </div>
        </aside>

        {/* ============ RIGHT SIDE - PRODUCTS ============ */}
        <main className="md:col-span-3">
          {/* PRODUCTS HEADER */}
          <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-teal-900">All Products</h2>
              <p className="text-gray-600 text-sm">⊕ {filteredProducts.length} Products</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 border border-gray-300 rounded hover:bg-gray-100">
                ≡ Grid View
              </button>
              <button className="p-2 bg-teal-800 text-white rounded hover:bg-teal-900">
                ≡ List View
              </button>
            </div>
          </div>

          {/* FILTER TAG */}
          <div className="mb-4 flex gap-2 items-center">
            <span className="text-gray-600 font-semibold">Filters:</span>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded text-teal-700 font-semibold"
            >
              <option value="new-to-old">Date: New to Old</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* PRODUCTS GRID */}
          <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition hover:border-teal-300"
              >
                {/* IMAGE WITH CAROUSEL */}
                <div className="relative bg-gray-100 aspect-square overflow-hidden group">
                  <img
                    src={product.images[product.currentImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />

                  {/* NEW BADGE */}
                  {product.isNew && (
                    <div className="absolute top-3 right-3 bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      NEW
                    </div>
                  )}

                  {/* CAROUSEL CONTROLS */}
                  <button
                    onClick={() => handlePrevImage(product.id)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow opacity-0 group-hover:opacity-100 transition"
                  >
                    <ChevronLeft size={20} className="text-gray-800" />
                  </button>
                  <button
                    onClick={() => handleNextImage(product.id)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow opacity-0 group-hover:opacity-100 transition"
                  >
                    <ChevronRight size={20} className="text-gray-800" />
                  </button>

                  {/* IMAGE COUNTER */}
                  <div className="absolute bottom-3 right-3 bg-teal-700 text-white text-xs font-semibold px-2 py-1 rounded">
                    {(product.currentImage || 0) + 1}/{product.images.length}
                  </div>
                </div>

                {/* PRODUCT INFO */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{product.brand}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-teal-700">
                      ${product.price.toLocaleString()}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      product.availability === 'available'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {product.availability === 'available' ? 'Available' : 'Sold'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* NO RESULTS */}
          {filteredProducts.length === 0 && (
            <div className="bg-white rounded-lg p-8 text-center border border-gray-200">
              <p className="text-gray-600 text-lg">No products found matching your criteria</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}#   b r i c k e l l - w a t c h -  
 