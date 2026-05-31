import Header from "../../components/layout/Header";

const About = () => {
  return (
    <>
      <Header />

      {/* 🔹 WHO WE ARE */}
      <section className="flex flex-col md:flex-row items-center gap-12 px-6 md:px-20 py-20">

        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Who We Are
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            VaiRaj EnginCo is a leading engineering solutions provider delivering
            intelligent infrastructure systems across highways, industries,
            and urban environments. We combine innovation, technology, and
            expertise to build smarter and safer systems.
          </p>
        </div>

        <div className="flex-1">
          <img
            src="/about_img/img1.jpg"
            alt="about"
            className="w-full rounded-xl"
          />
        </div>

      </section>

      {/* 🔥 STATS */}
      <section className="bg-black text-white py-16 px-6 md:px-20 flex flex-col md:flex-row justify-between text-center gap-10">

        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-400">50+</h1>
          <p className="mt-2">Projects Delivered</p>
        </div>

        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-400">10+</h1>
          <p className="mt-2">Years Experience</p>
        </div>

        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-400">100%</h1>
          <p className="mt-2">Client Satisfaction</p>
        </div>

      </section>

      {/* 🔹 VISION */}
      <section className="flex flex-col md:flex-row gap-8 px-6 md:px-20 py-20">

        <div className="flex-1 p-8 bg-gray-900 text-white rounded-xl hover:-translate-y-2 hover:bg-yellow-400 hover:text-black transition">
          <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
          <p>
            To lead the future of smart infrastructure with innovation and sustainability.
          </p>
        </div>

        <div className="flex-1 p-8 bg-gray-900 text-white rounded-xl hover:-translate-y-2 hover:bg-yellow-400 hover:text-black transition">
          <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
          <p>
            Deliver cutting-edge engineering solutions that enhance safety and efficiency.
          </p>
        </div>

      </section>

      {/* 🔥 PROJECTS */}
      <section className="px-6 md:px-20 py-20 text-center">

        <h2 className="text-3xl font-bold mb-10">Our Projects</h2>

        <div className="flex flex-col md:flex-row gap-6">

          <div className="relative flex-1 overflow-hidden rounded-xl group">
            <img
              src="/about_img/project1.webp"
              className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute bottom-0 w-full bg-black/60 text-white py-2">
              Highway Monitoring
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden rounded-xl group">
            <img
              src="/about_img/vids.png"
              className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute bottom-0 w-full bg-black/60 text-white py-2">
              Video Incident Detection System
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden rounded-xl group">
            <img
              src="/about_img/project2.webp"
              className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute bottom-0 w-full bg-black/60 text-white py-2">
              Traffic Analytics
            </div>
          </div>

        </div>

      </section>

    </>
  );
};

export default About;