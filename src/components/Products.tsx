import { Download } from 'lucide-react';
import { products } from '../data/products';
import { generateCataloguePDF } from '../utils/pdfGenerator';
import HeroCarousel from './HeroCarousel';

export default function Products() {
  const handleGenerateCatalogue = () => {
    generateCataloguePDF(products);
  };

  const nutsProducts = products.filter(p => p.category === 'nuts');
  const confectioneryProducts = products.filter(p => p.category === 'confectionery');
  const beveragesProducts = products.filter(p => p.category === 'beverages');
  const teaProducts = products.filter(p => p.category === 'tea');

  return (
    <div className="w-full py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <HeroCarousel />
          <p className="text-l text-gray-700 mb-8">
            These are just some of the products we supply! We offer many more varieties — including nuts, beverages, confectionery, and premium tea — tailored for the hospitality industry.
          </p>
          <button
            onClick={handleGenerateCatalogue}
            className="px-8 py-4 bg-[#F04323] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-[#d63920] transition-all duration-300 transform hover:scale-105 flex items-center gap-3 mx-auto"
          >
            <Download className="w-5 h-5" />
            Download Complete Catalogue
          </button>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#0A1C46] mb-8">Nuts & Seeds</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {nutsProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A1C46] mb-2">
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="text-gray-600 mb-3 text-sm">
                      {product.description}
                    </p>
                  )}
                  {product.variants && (
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant) => (
                        <span
                          key={variant}
                          className="px-3 py-1 bg-gradient-to-r from-[#0A1C46] to-[#1a3a6b] text-white text-xs rounded-full"
                        >
                          {variant}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#0A1C46] mb-8">Confectionery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {confectioneryProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A1C46] mb-2">
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="text-gray-600 mb-3 text-sm">
                      {product.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#0A1C46] mb-8">Beverages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {beveragesProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A1C46] mb-2">
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="text-gray-600 mb-3 text-sm">
                      {product.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-[#0A1C46] mb-8">Premium Tea</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teaProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A1C46] mb-2">
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="text-gray-600 mb-3 text-sm">
                      {product.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 flex justify-center">
          <button
            onClick={handleGenerateCatalogue}
            className="px-10 py-4 bg-[#0A1C46] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-[#152d5e] transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
          >
            <Download className="w-5 h-5" />
            Download Complete Catalogue
          </button>
        </div>
      </div>
    </div>
  );
}
