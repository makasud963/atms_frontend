import Header from "../../components/layout/Header";
import Slider from "../../components/layout/Slider";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <Header />
      <Slider />

      {/* 🔹 ABOUT */}
      <section className="flex flex-col md:flex-row items-center gap-10 px-6 md:px-20 py-16">
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            About VaiRaj EnginCo
          </h2>
          <p className="text-lg mb-5 text-gray-600">
            We provide advanced engineering solutions for highways, traffic
            systems, and infrastructure projects. Our goal is to build smarter
            and safer roads using modern technologies.
          </p>
          <button className="bg-yellow-400 px-5 py-2 rounded hover:bg-yellow-500 transition">
            Read More
          </button>
        </div>

        <div className="flex-1">
          <img
            src="/about_img/home_about.jpg"
            className="w-full rounded-xl"
          />
        </div>
      </section>

      {/* 🔥 SERVICES */}
      <section className="px-6 md:px-20 py-16 text-center bg-gray-100">
        <h2 className="text-3xl font-bold mb-10">Our Services</h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center">
          <div className="bg-white rounded-xl overflow-hidden shadow hover:-translate-y-2 transition duration-300 w-full md:w-72">
            <img
              src="/about_img/project2.webp"
              className="w-full h-48 object-cover"
            />
            <h3 className="p-4 font-semibold">Traffic Management</h3>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow hover:-translate-y-2 transition duration-300 w-full md:w-72">
            <img
              src="/about_img/vids.png"
              className="w-full h-48 object-cover"
            />
            <h3 className="p-4 font-semibold">
              Video Incident Detection System
            </h3>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow hover:-translate-y-2 transition duration-300 w-full md:w-72">
            <img
              src="/about_img/project1.webp"
              className="w-full h-48 object-cover"
            />
            <h3 className="p-4 font-semibold">Surveillance System</h3>
          </div>
        </div>
      </section>

      {/* 🔹 WHY */}
      <section className="px-6 md:px-20 py-12 text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us</h2>

        <div className="flex flex-wrap justify-center gap-6 text-lg">
          <div>✔ Experienced Team</div>
          <div>✔ Modern Technology</div>
          <div>✔ Reliable Solutions</div>
          <div>✔ 24/7 Support</div>
        </div>
      </section>

      {/* 🔥 PROJECTS */}
      <section className="px-6 md:px-20 py-16 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Projects</h2>

        <div className="flex flex-col md:flex-row gap-5">
          <img
            src="/homepage_img/img1.jpg"
            className="w-full md:w-1/3 rounded-xl"
          />
          <img
            src="/homepage_img/img2.jpg"
            className="w-full md:w-1/3 rounded-xl"
          />
          <img
            src="/homepage_img/img3.jpg"
            className="w-full md:w-1/3 rounded-xl"
          />
        </div>
      </section>

      {/* 🔹 CTA */}
      <section className="px-6 md:px-20 py-16 text-center bg-gray-900 text-white">
        <h2 className="text-3xl font-bold">
          Looking for Smart Traffic Solutions?
        </h2>

        <Link to="/contact">
          <button className="mt-5 bg-yellow-400 text-black px-6 py-3 rounded hover:bg-yellow-500 transition">
            Contact Us
          </button>
        </Link>
      </section>
    </>
  );
};

export default Home;