import React from "react";
import { Slide } from "react-awesome-reveal";
import { Link, useNavigate } from "react-router-dom";

const heroData = {
  title: "Welcome to Shanu-Mart",
  subtitle:
    "Discover fresh groceries, daily deals, and quick delivery — all at your doorstep!",
  buttonText: "Start Shopping",
  buttonLink: "",
};

const HeroBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative text-center py-24 px-6 bg-gradient-to-br from-green-100 via-green-200 to-green-100 overflow-hidden rounded-b-3xl">

      <div className="relative max-w-4xl mx-auto z-10">

        <h1 className="whitespace-nowrap overflow-hidden text-ellipsis text-[clamp(1.75rem,6vw,3.5rem)] font-extrabold text-green-900 mb-6 tracking-tight leading-tight drop-shadow-xl">
          <Slide direction="right">
            <span>
              Welcome to <span className="text-yellow-500">Shanu-</span>Mart 
            </span>
          </Slide>
        </h1>

        <p className="text-xl sm:text-2xl text-green-800 mb-10">
          {heroData.subtitle}
        </p>

        <Link to={heroData.buttonLink}>
          <button
            onClick={() => navigate(heroData.buttonLink)}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-md transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_25px_rgba(34,197,94,0.5)]"
          >
            {heroData.buttonText} 
          </button>
        </Link>
      </div>

      {/* CSS */}
      <style>
        {`
        .flower {
          position: absolute;
          top: -10vh;
          font-size: 30px;
          animation: fall linear infinite;
        }

        .flower1 {
          left: 10%;
          animation-duration: 6s;
        }

        .flower2 {
          left: 30%;
          animation-duration: 8s;
        }

        .flower3 {
          left: 60%;
          animation-duration: 7s;
        }

        .flower4 {
          left: 85%;
          animation-duration: 9s;
        }

        @keyframes fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }
        `}
      </style>

    </section>
  );
};

export default HeroBanner;