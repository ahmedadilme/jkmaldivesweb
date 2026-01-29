import { Package, Truck, Gift, Settings } from 'lucide-react';
import { featuredProducts } from '../data/products';

interface HomeProps {
  onNavigate: (page: string) => void;
  onScrollToContact: () => void;
}

export default function Home({ onNavigate, onScrollToContact }: HomeProps) {
  return (
    <div className="w-full">
      <section className="relative py-24 px-6 overflow-hidden">
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/jkmaldives-vid.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Optional Overlay for readability */}
  <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-gray-100/20 backdrop-blur-sm"></div>

  {/* Foreground Content */}
  <div className="relative max-w-7xl mx-auto text-center">
    <div className="mb-8"></div>
    <h1 className="text-3xl md:text-3xl font-bold text-[#0A1C46] mb-6 drop-shadow-md">
      Your Trusted Resort Supply Partner in the Maldives
    </h1>
    <p className="text-xl md:text-2xl text-gray-800 mb-10 max-w-3xl mx-auto">
      Delivering premium nuts, confectionery, and minibar essentials to luxury resorts.
    </p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button
        onClick={() => onNavigate('products')}
        className="px-8 py-4 bg-[#F04323] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-[#d63920] transition-all duration-300 transform hover:scale-105"
      >
        View Products
      </button>
      <button
        onClick={onScrollToContact}
        className="px-8 py-4 bg-white text-[#0A1C46] font-semibold rounded-lg shadow-lg hover:shadow-xl border-2 border-[#0A1C46] transition-all duration-300 transform hover:scale-105"
      >
        Contact Us
      </button>
    </div>
  </div>
</section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0A1C46] mb-6 text-center">About JK Maldives</h2>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
            JK Maldives is your premier partner for resort supply solutions in the Maldives.
            We specialize in sourcing, quality control, and delivering premium nuts, confectionery,
            and minibar essentials to luxury resorts. With our commitment to excellence and
            on-time delivery, we ensure your guests enjoy only the finest products.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0A1C46] mb-12 text-center">Core Competencies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#F04323] rounded-full flex items-center justify-center mb-6 mx-auto">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1C46] mb-3 text-center">
                Sourcing & Quality Control
              </h3>
              <p className="text-gray-600 text-center">
                We source only the finest products and maintain rigorous quality standards.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#F04323] rounded-full flex items-center justify-center mb-6 mx-auto">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1C46] mb-3 text-center">
                On-time Delivery
              </h3>
              <p className="text-gray-600 text-center">
                Reliable logistics ensure your supplies arrive exactly when you need them.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#F04323] rounded-full flex items-center justify-center mb-6 mx-auto">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1C46] mb-3 text-center">
                Custom Packaging
              </h3>
              <p className="text-gray-600 text-center">
                Tailored packaging solutions to match your resort's brand and standards.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-[#F04323] rounded-full flex items-center justify-center mb-6 mx-auto">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1C46] mb-3 text-center">
                Tailor-made Supply Chains
              </h3>
              <p className="text-gray-600 text-center">
                Customized supply chain solutions designed for your specific needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0A1C46] mb-12 text-center">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#0A1C46] mb-3 text-center">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-center mb-4">
                    {product.description}
                  </p>
                  {product.variants && (
                    <div className="flex flex-wrap gap-2 justify-center">
                      {product.variants.map((variant) => (
                        <span
                          key={variant}
                          className="px-3 py-1 bg-[#F04323] text-white text-sm rounded-full"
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
          <div className="text-center">
            <button
              onClick={() => onNavigate('products')}
              className="px-10 py-4 bg-[#0A1C46] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:bg-[#152d5e] transition-all duration-300 transform hover:scale-105"
            >
              View All Products
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
