import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import profile from "../assets/profile.jpg";

export default function Hero() {
  const [text] = useTypewriter({
    words: [
      "Aspiring Software Developer",
      "Computer Science Student",
      "Frontend Developer (React)",
      "Problem Solver",
    ],
    loop: {},
    typeSpeed: 80,
    deleteSpeed: 50,
    delaySpeed: 1500,
  });

  return (
    <section
      id="hero"
      className="
        min-h-screen 
        bg-[#337985] 
        text-white 
        flex 
        items-center
        py-16
      "
    >
      <div
        className="
          mx-auto 
          max-w-6xl
          grid 
          grid-cols-1 
          md:grid-cols-2 
          items-center 
          gap-10 
          px-6
        "
      >
        {/* LEFT SIDE - TEXT */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            I am <span className="font-semibold">MAGESHWARI</span>
          </h1>

          <div
            className="
              border-4 
              border-white 
              inline-block 
              px-4 
              py-2 
              mt-6 
              text-lg 
              sm:text-xl 
              lg:text-2xl 
              font-bold
            "
          >
            {text}
            <Cursor />
          </div>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="flex justify-center">
          <img
            src={profile}
            alt="Profile"
            className="
              w-[220px]
              sm:w-[280px]
              md:w-[320px]
              lg:w-[420px]
              aspect-[3/4]
              object-cover
              rounded-2xl
              transition 
              duration-700
              hover:scale-105
            "
          />
        </div>
      </div>
    </section>
  );
}
