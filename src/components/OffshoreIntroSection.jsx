import img2 from "../images/img2.png"

const OffshoreIntroSection = () => {
  return (
    <div className="pl-20 pt-20 pr-10 w-full h-screen bg-black flex">
      <div className="flex-[1] bg-black/50 text-white">
        <h1 className="text-4xl font-semibold">
          Output-Driven Offshore Software <br /> Development Centre
        </h1>
        <p className="mt-10 text-xl">
          Offshore development services refers to the practice of hiring a
          remote team or a <br /> software development company
        </p>

        <div className="relative pr-1">
          <div
            className="absolute top-0 right-0 h-full w-[3px] 
                  bg-gradient-to-b from-blue-500 via-cyan-400 to-green-500
                  rounded-full"
          />

          <p className="mt-20 text-white">
            Offshore development services refers to the practice of hiring a
            remote team or a software <br /> development company in a different
            company to help reduce development costs Offshore <br /> development
            services refers to the practice of hiring a remote team or a
            software development <br /> company Offshore development services
            refers to the practice of hiring a remote team or a <br /> software
            development company in a different company to help reduce
            development costs
            <br />
            Offshore development services refers to the practice of hiring a
            remote team or a software
          </p>

          <p className="mt-7 text-white">
            development costs Offshore development services refers to the
            practice of hiring a remote team <br /> or a software development
            company in a different company
          </p>
        </div>
      </div>

      <div className="flex-[1] bg-black/30">
        <img src={img2} alt="" />
      </div>
    </div>
  );
};

export default OffshoreIntroSection;
