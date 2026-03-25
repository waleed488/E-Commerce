import { assets } from '../frontend_assets/assets';

const About = () => {
  return (
    <div className="px-4 sm:px-10 py-10">

      {/* ABOUT US HEADING */}
      <div className="flex items-center justify-center gap-3 mb-12">
        <h2 className="text-2xl text-gray-500 tracking-wide uppercase">
          ABOUT <span className="text-gray-800 font-semibold">US</span>
        </h2>
        <span className="w-10 h-[2px] bg-gray-700 inline-block"></span>
      </div>

      {/* IMAGE + TEXT ROW */}
      <div className="flex flex-col sm:flex-row gap-12 mb-16">

        {/* LEFT — Image */}
        <div className="sm:w-[45%]">
          <img
            src={assets.about_img}
            alt="About Us"
            className="w-full object-cover"
          />
        </div>

        {/* RIGHT — Text */}
        <div className="sm:w-[55%] flex flex-col justify-center gap-6 text-gray-600 text-[15px] leading-relaxed">

          <p>
            Forever was born out of a passion for innovation and a desire to
            revolutionize the way people shop online. Our journey began with a
            simple idea: to provide a platform where customers can easily
            discover, explore, and purchase a wide range of products from the
            comfort of their homes.
          </p>

          <p>
            Since our inception, we've worked tirelessly to curate a diverse
            selection of high-quality products that cater to every taste and
            preference. From fashion and beauty to electronics and home
            essentials, we offer an extensive collection sourced from trusted
            brands and suppliers.
          </p>

          <div>
            <p className="font-bold text-gray-800 mb-2">Our Mission</p>
            <p>
              Our mission at Forever is to empower customers with choice,
              convenience, and confidence. We're dedicated to providing a
              seamless shopping experience that exceeds expectations, from
              browsing and ordering to delivery and beyond.
            </p>
          </div>

        </div>
      </div>

      {/* WHY CHOOSE US HEADING */}
      <div className="flex items-center gap-3 mb-10">
        <h2 className="text-2xl text-gray-500 tracking-wide uppercase">
          WHY <span className="text-gray-800 font-semibold">CHOOSE US</span>
        </h2>
        <span className="w-10 h-[2px] bg-gray-700 inline-block"></span>
      </div>

    </div>
  );
};

export default About;