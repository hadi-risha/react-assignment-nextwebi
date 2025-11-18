import img1 from "../images/img1.png"
import logo from "../images/logo.png";
import DownArrow from '../icons/DownArrow';
import LeftArrow from '../icons/LeftArrow';
import RightArrow from '../icons/RightArrow';


const Home = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${img1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        width: "100%",
      }}
      className="px-20 py-8 border border-white/20"
    >

      <header className="flex items-center justify-between">
        {/* Logo */}
        <img src={logo} alt="Company logo" className="h-6 w-auto" />

        <nav>
          <ul className="flex items-center gap-5 text-white text-sm font-semibold">
            <li className="flex items-center gap-1 cursor-pointer">
              Company
              <DownArrow size={14} />
            </li>
            <li className="flex items-center gap-1 cursor-pointer">
              Services
              <DownArrow size={14} />
            </li>
            <li className="flex items-center gap-1 cursor-pointer">
              Hire developer
              <DownArrow size={14} />
            </li>
            <li className="flex items-center gap-1 cursor-pointer">
              Solutions
              <DownArrow size={14} />
            </li>
            <li className="flex items-center gap-1 cursor-pointer">
              Technologies
              <DownArrow size={14} />
            </li>
            <li className="flex items-center gap-1 cursor-pointer">
              Our Work
              <DownArrow size={14} />
            </li>
          </ul>
        </nav>

        <button className="bg-red-500 text-white text-xs font-semibold px-4 py-1 rounded-lg">
          Contact Us
        </button>
      </header>

      {/* main content */}
      <div className="mt-32 flex items-center justify-between gap-10 text-white">
        <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center">
          <LeftArrow size={28} />
        </div>

        <div className="flex-1 text-center min-w-0">
          <p className="font-semibold text-7xl">
            Offshore Software <br /> Development Company in <br />
            New York
          </p>

          <p className="mt-6 text-2xl font-light">
            At Newxtwebi, we provide agile result-oriented offshore software
            development services for <br /> companies ranging from startups to
            enterprise to help you keep up with constant <br /> technological
            evolution. We deploy a team of expert developers.
          </p>

          <div className="mt-6 flex items-center justify-center gap-7">
            <button className="bg-blue-600 text-white font-semibold px-7 py-2 rounded-lg">
              Get in Touch
            </button>

            <button className="bg-transparent border border-white text-white font-semibold px-7 py-2 rounded-lg">
              Our works
            </button>
          </div>

          <div className="mt-14 flex items-center justify-center gap-4">
            <div className="h-2.5 w-2.5 bg-blue-500 rounded-full"></div>
            <div className="h-2.5 w-2.5 bg-white rounded-full"></div>
            <div className="h-2.5 w-2.5 bg-white rounded-full"></div>
          </div>
        </div>

        <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center">
          <RightArrow size={28} />
        </div>
      </div>
    </div>
  );
}

export default Home
