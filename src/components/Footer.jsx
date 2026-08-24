export default function Footer() {

  
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
           NexCart
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Your one-stop destination for modern shopping.
            Quality products. Smooth experience.
          </p>
        </div>

        {/* Links Section */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">
            Quick Links
          </h4>

          <div className="flex flex-wrap gap-4 sm:gap-6 text-gray-500 text-sm">
            <span className="hover:text-black cursor-pointer transition">
              Home
            </span>
            <span className="hover:text-black cursor-pointer transition">
              Shop
            </span>
            <span className="hover:text-black cursor-pointer transition">
              Cart
            </span>
            <span className="hover:text-black cursor-pointer transition">
              Admin
            </span>
          </div>
        </div>

        {/* Newsletter Section */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">
            Subscribe to Newsletter
          </h4>

          <div className="flex border border-gray-300 rounded overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-3 py-2 text-sm outline-none"
            />
            <button className="bg-black text-white px-4 text-sm hover:bg-gray-800 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-200 py-4 text-center text-sm text-gray-500">
        © 2026 ShopEase. All rights reserved.
      </div>

    </footer>
  );
}