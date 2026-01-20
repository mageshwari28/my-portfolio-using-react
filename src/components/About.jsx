import profile from "../assets/profile.jpg";
import { useTypewriter, Cursor } from "react-simple-typewriter";


export default function About() {
  const [text] = useTypewriter({
    words: ["About me"],
    loop: true,
    typeSpeed: 80,
    deleteSpeed: 50,
    delaySpeed: 1000,
  });

  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="mx-auto flex flex-col md:flex-row items-center gap-10 max-w-6xl px-4">
        
        {/* Image */}
        <div className="md:w-1/2 w-full">
          <img
            src={profile}
            alt="Profile"
            className="h-[350px] md:h-[520px] w-full object-cover rounded-2xl hover:grayscale-0 hover:scale-105 transition-transform duration-700"
          />
        </div>

        {/* Text */}
        <div className="md:w-1/2 w-full mt-6 md:mt-0">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 md:mb-10 border-2 border-black inline-block px-6 py-3">
            {text} <Cursor />
          </h1>

          <p className="text-gray-700 text-lg mb-6">
            I am highly enthusiastic about learning and passionate about exploring
            and expanding my skills in Full Stack Development. I enjoy taking on new
            challenges and continuously improving my knowledge through hands-on projects.
          </p>

          {/* Personal Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="font-bold text-gray-700">Name:</p>
              <p className="font-semibold text-lg">Mageshwari</p>
            </div>

            <div>
              <p className="font-bold text-gray-700">Email:</p>
              <p className="font-semibold text-lg break-words">mageshwaris025@gmail.com</p>
            </div>

            <div>
              <p className="font-bold text-gray-700">Phone:</p>
              <p className="font-semibold text-lg">+91 9894578840</p>
            </div>

            <div>
              <p className="font-bold text-gray-700">Languages:</p>
              <p className="font-semibold text-lg">Tamil | English | Hindi</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
