export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-100">
      <h2 className="text-center text-2xl sm:text-3xl font-bold mb-10">What I Do</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto px-4">
        <div className="bg-white p-4 sm:p-6 shadow rounded-lg text-center hover:scale-105 transition">
          Frontend Development (React)
        </div>
        <div className="bg-white p-4 sm:p-6 shadow rounded-lg text-center hover:scale-105 transition">
          UI Design with Tailwind CSS
        </div>
        <div className="bg-white p-4 sm:p-6 shadow rounded-lg text-center hover:scale-105 transition">
          Mini Project Development
        </div>
      </div>
    </section>
  );
}
