const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-5xl font-bold mb-4">Transform Your Body</h1>
      <p className="text-xl mb-6">Join our gym today and reach your fitness goals</p>
      <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
        Get Started
      </button>
    </section>
  );
};

export default Hero;
