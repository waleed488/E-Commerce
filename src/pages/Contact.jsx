import { assets } from '../frontend_assets/assets';

const Contact = () => {
  return (
    <div className="px-4 sm:px-10 py-10">

      {/* CONTACT US HEADING */}
      <div className="flex items-center justify-center gap-3 mb-12">
        <h2 className="text-2xl text-gray-500 tracking-wide uppercase">
          CONTACT <span className="text-gray-800 font-semibold">US</span>
        </h2>
        <span className="w-10 h-[2px] bg-gray-700 inline-block"></span>
      </div>

      {/* IMAGE + INFO ROW */}
      <div className="flex flex-col sm:flex-row gap-16 mb-16">

        {/* LEFT — Image */}
        <div className="sm:w-[50%]">
          <img
            src={assets.contact_img}
            alt="Contact Us"
            className="w-full object-cover"
          />
        </div>

        {/* RIGHT — Contact Info */}
        <div className="sm:w-[50%] flex flex-col justify-center gap-6 text-gray-600 text-[15px] leading-relaxed">

          {/* Our Store */}
          <div>
            <p className="font-bold text-gray-800 text-lg mb-3">Our Store</p>
            <p>Street 4, Abbottabad</p>
            <p>KPK, Abbottabad, Pakistan</p>
            <br />
            <p>Tel: +92 300 1234567</p>
            <p>Email: admin@forever.com</p>
          </div>

          {/* Careers */}
          <div>
            <p className="font-bold text-gray-800 text-lg mb-3">Careers at Forever</p>
            <p className="text-gray-500 mb-5">
              Learn more about our teams and job openings.
            </p>
            <button className="border border-black px-8 py-3 text-sm hover:bg-black hover:text-white transition-all duration-300">
              Explore Jobs
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Contact;