


import p_img46 from '../frontend_assets/p_img46.png'

const Hero = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className='flex flex-col sm:flex-row border border-gray-400'>
        
        {/* Left */}
        <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
          <div className='text-[#414141]'>
            <div className='flex items-center gap-2'>
              <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
              <p className='font-medium text-sm md:text-base'>OUR BESTSELLERS</p>
            </div>

            <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed'>
              Latest Arrivals
            </h1>

            <div className='flex items-center gap-2 cursor-pointer'>
              <p className='font-semibold text-sm md:text-base'>SHOP NOW</p>
              <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className='w-full sm:w-1/2 bg-[#ffdede]'>
          <img
            className='w-full h-full object-cover'
            // src={assets.hero_img}
            src={p_img46}
            alt="Hero"
          />
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className='bg-[#fff1f1] py-10 px-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center'>
        <div className='p-4'>
          <h3 className='font-semibold text-lg'>Free Shipping</h3>
          <p className='text-sm text-gray-600'>On all orders over $50</p>
        </div>
        <div className='p-4'>
          <h3 className='font-semibold text-lg'>Easy Returns</h3>
          <p className='text-sm text-gray-600'>30-day return policy</p>
        </div>
        <div className='p-4'>
          <h3 className='font-semibold text-lg'>Secure Payment</h3>
          <p className='text-sm text-gray-600'>100% secure checkout</p>
        </div>
      </div>

      
      {/* CTA SECTION */}
      <div className='bg-[#fff1f1] py-12 text-center'>
        <h2 className='text-2xl font-semibold mb-4'>
          Discover Your Style Today
        </h2>
        <p className='text-gray-600 mb-6'>
          New trends. Fresh fits. Upgrade your wardrobe now.
        </p>
        <button className='bg-[#414141] text-white px-6 py-2 rounded hover:bg-black transition'>
          Explore Collection
        </button>
      </div>
    </>
  )
}

export default Hero