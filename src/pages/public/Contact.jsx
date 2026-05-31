import Header from "../../components/layout/Header";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <>
      <Header />

      {/* 🔥 HERO */}
      <section className="h-56 bg-[url('/homepage_img/contact.jpg')] bg-cover bg-center flex items-center justify-center">
        <h1 className="text-white text-4xl font-bold">Contact Us</h1>
      </section>

      <div className="px-6 md:px-20 py-16">

        {/* 🔹 CONTACT INFO */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">

          <div className="flex-1 p-6 text-center bg-gray-100 rounded-xl hover:-translate-y-2 hover:bg-yellow-400 transition">
            <FaMapMarkerAlt className="text-3xl mx-auto mb-3" />
            <h3 className="font-semibold text-lg">Address</h3>
            <p className="text-sm mt-2">
              Fujiyama Power Systems Limited (UTL Solar)
              63, 2nd Floor, Metro Station, near Andaaz Banquet,
              opposite Kirti Nagar, Block B, Kirti Nagar, New Delhi, Delhi, 110015
            </p>
          </div>

          <div className="flex-1 p-6 text-center bg-gray-100 rounded-xl hover:-translate-y-2 hover:bg-yellow-400 transition">
            <FaPhoneAlt className="text-3xl mx-auto mb-3" />
            <h3 className="font-semibold text-lg">Phone</h3>
            <p className="text-sm mt-2">+91 9876543210</p>
          </div>

          <div className="flex-1 p-6 text-center bg-gray-100 rounded-xl hover:-translate-y-2 hover:bg-yellow-400 transition">
            <FaEnvelope className="text-3xl mx-auto mb-3" />
            <h3 className="font-semibold text-lg">Email</h3>
            <p className="text-sm mt-2">info@vairaj.com</p>
          </div>

        </div>

        {/* 🔥 MAIN SECTION */}
        <div className="flex flex-col md:flex-row gap-10">

          {/* 📨 FORM */}
          <div className="flex-1">
            <h2 className="text-2xl font-semibold mb-4">Send Message</h2>

            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              <textarea
                placeholder="Your Message"
                className="p-3 border border-gray-300 rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              ></textarea>

              <button className="bg-gray-900 text-white py-3 rounded-md hover:bg-yellow-400 hover:text-black transition">
                Send Message
              </button>
            </div>
          </div>

          {/* 🗺️ MAP */}
          <div className="flex-1">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.1181063142735!2d77.1512425!3d28.656182100000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d035b3eab32df%3A0xdd1df5007e891b49!2sFujiyama%20Power%20Systems%20Limited%20(UTL%20Solar)!5e0!3m2!1sen!2sin!4v1774422634829!5m2!1sen!2sin"
              loading="lazy"
              title="map"
              className="w-full h-full min-h-[400px] rounded-xl"
            ></iframe>
          </div>

        </div>

      </div>
    </>
  );
};

export default Contact;