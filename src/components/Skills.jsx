export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-[#4A8F99]">
      <h2 className="text-center text-3xl font-bold mb-10 text-white">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto px-4">
        <div className="bg-white p-6 shadow rounded-lg hover:scale-105 transition-transform duration-300 text-center">HTML</div>
        <div className="bg-white p-6 shadow rounded-lg hover:scale-105 transition-transform duration-300 text-center">CSS</div>
        <div className="bg-white p-6 shadow rounded-lg hover:scale-105 transition-transform duration-300 text-center">JAVASCRIPT</div>
        <div className="bg-white p-6 shadow rounded-lg hover:scale-105 transition-transform duration-300 text-center">REACT</div>
        <div className="bg-white p-6 shadow rounded-lg hover:scale-105 transition-transform duration-300 text-center">C</div>
        <div className="bg-white p-6 shadow rounded-lg hover:scale-105 transition-transform duration-300 text-center">JAVA</div>
      </div>
    </section>
  );
}
