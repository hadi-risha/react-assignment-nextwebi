import logo2 from "../images/logo2.png";
import logo3 from "../images/logo3.png";
import logo4 from "../images/logo4.png";
import logo5 from "../images/logo5.png";
import logo6 from "../images/logo6.png";

const Companis = () => {
  return (
    <div className="px-20 py-20 w-full bg-black text-white flex flex-col items-center">
      <p className="text-center text-lg">Trusted by 100+ Clients Globally</p>

      <div className="mt-10 flex items-center justify-center gap-20">
        <img src={logo2} alt="" className="h-9 object-contain" />
        <img src={logo3} alt="" className="h-9 object-contain" />
        <img src={logo4} alt="" className="h-9 object-contain" />
        <img src={logo5} alt="" className="h-9 object-contain" />
        <img src={logo6} alt="" className="h-9 object-contain" />
      </div>
    </div>
  );
};

export default Companis;
