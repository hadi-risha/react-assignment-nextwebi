import gradient from "../images/gradient.png";

const Services = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${gradient})`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "150vh", 
        width: "100%",
      }}
      className="pl-20 pt-20 text-white"
    >
      <h1 className="text-4xl font-semibold">
        Output-Driven Offshore Software <br /> Development Centre
      </h1>
      <p className="mt-10 text-xl">
        Offshore development services refers to the practice of hiring a remote
        team or a software development <br /> company in a different company to
        help reduce development costs
      </p>

      <div className="grid grid-cols-3 gap-8 w-full px-10 py-10">
        <div className="bg-[#191919] py-10 p-6 rounded-2xl text-white shadow-lg">
          <h2 className="text-xl font-semibold mb-6">
            Offshore software development consulting
          </h2>

          <p className=" leading-relaxed text-white/80">
            Customized offshore software development consulting service to help
            you enhance your digital landscape with the latest technology. Our
            team of expert offshore software developers will help you integrate
            the latest technologies with a strategized roadmap and plan.
          </p>
        </div>

        <div className="bg-[#191919] py-10 p-6 rounded-2xl text-white shadow-lg">
          <h2 className="text-xl font-semibold mb-8">Digital Transformation</h2>
          <p className="leading-relaxed text-white/80">
            Transform your digital landscape with our professional digital
            transformation services which strategically uses digital
            technologies to radically improve or reinvent a company’s business
            processes, customer experiences, and culture.
          </p>
        </div>

        <div className="bg-[#191919] py-10 p-6 rounded-2xl text-white shadow-lg">
          <h2 className="text-xl font-semibold mb-8">Web Development</h2>
          <p className="leading-relaxed text-white/80">
            Enhance your business agility with web application development
            solutions delivering an intuitive digital experience. Our team has
            significant experience in handling multiple types of offshore custom
            software development projects that will help you transform your
            digital landscape and augment sales.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8 w-full px-10 py-10">
        <div className="bg-[#191919] py-10 p-6 rounded-2xl text-white shadow-lg">
          <h2 className="text-xl font-semibold mb-6">
            Offshore software development consulting
          </h2>

          <p className=" leading-relaxed text-white/80">
            Customized offshore software development consulting service to help
            you enhance your digital landscape with the latest technology. Our
            team of expert offshore software developers will help you integrate
            the latest technologies with a strategized roadmap and plan.
          </p>
        </div>

        <div className="bg-[#191919] py-10 p-6 rounded-2xl text-white shadow-lg">
          <h2 className="text-xl font-semibold mb-8">Digital Transformation</h2>
          <p className="leading-relaxed text-white/80">
            Transform your digital landscape with our professional digital
            transformation services which strategically uses digital
            technologies to radically improve or reinvent a company’s business
            processes, customer experiences, and culture.
          </p>
        </div>

        <div className="bg-[#191919] py-10 p-6 rounded-2xl text-white shadow-lg">
          <h2 className="text-xl font-semibold mb-8">Web Development</h2>
          <p className="leading-relaxed text-white/80">
            Enhance your business agility with web application development
            solutions delivering an intuitive digital experience. Our team has
            significant experience in handling multiple types of offshore custom
            software development projects that will help you transform your
            digital landscape and augment sales.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Services
