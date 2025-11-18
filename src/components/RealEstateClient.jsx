import img5 from "../images/img5.png";
import LeftArrow from '../icons/LeftArrow';
import RightArrow from '../icons/RightArrow';

const RealEstateClient = () => {
  return (
    <div className="pl-28 pr-22 w-full min-h-screen text-white relative">
      <div className="ml-34">
        <h1 className="text-5xl font-semibold">
          Where great ideas became real results
        </h1>
        <p className="mt-10 text-xl">
          Offshore development services refers to the practice of hiring a
          remote team or a software development <br /> company in a different
          company to help reduce development costs
        </p>
      </div>

      <div className="flex items-center justify-between gap-10">
        <div className="bg-gray-600 w-12 h-9 rounded-full flex items-center justify-center">
          <LeftArrow size={28} />
        </div>
        <div className="ml-20 text-white w-full">
          <div className="mt-14 w-[90%] bg-white rounded-3xl p-12 flex items-center gap-10">
            <div className="flex-[0.8]">
              <h2 className="text-3xl font-semibold text-black leading-snug">
                Web Application <br /> Development For A Real <br />
                Estate Company In Dubai
              </h2>

              <p className="mt-5 text-[16px] text-black/70 leading-relaxed">
                Our client, a real estate agency based in Dubai, recognized the
                growing demand for a streamlined platform that would facilitate
                the process of buying and renting properties in Dubai.
              </p>
            </div>

            <div
              className="flex-[1.2] h-[350px] rounded-2xl overflow-hidden"
              style={{
                backgroundImage: `url(${img5})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            ></div>
          </div>
        </div>
        <div className="mr-10 bg-blue-500 w-12 h-9 rounded-full flex items-center justify-center">
          <RightArrow size={28} />
        </div>
      </div>

      <div className="mt-10 flex gap-3 absolute left-1/2 -translate-x-1/2">
        <div className="bg-white h-1.5 w-4 rounded-full"></div>
        <div className="bg-white h-1.5 w-4 rounded-full"></div>
        <div className="bg-blue-500 h-1.5 w-7 rounded-full"></div>
      </div>
    </div>
  );
}

export default RealEstateClient
