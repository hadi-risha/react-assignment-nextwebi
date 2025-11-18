import img11 from "../images/img11.png"
import india from "../images/india.png";
import UAE from "../images/UAE.png";
import USA from "../images/USA.png";

const Contact = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${img11})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        width: "100%",
      }}
      className="px-20 py-8 text-white"
    >
      <div className="flex gap-6 h-full">
        <div className="flex-1 rounded-xl p-6">
          <p>Get in touch</p>
          <p className="mt-4 text-2xl font-semibold">
            Connect for Excellence Your Gateway to
            <br /> Exceptional Solutions.
          </p>
          <div className="mt-20 flex">
            <div className="space-y-6">
              <img src={india} alt="india" />
              <p>India</p>
              <p>
                4th Floor, 32/1, Mpark, NCPR Industrial Layout, Doddanekundi
                Industrial Area 2, Seetharampalya, Mahadevapura, Bengaluru,
                Karnataka 560048.
              </p>
            </div>
            <div className="space-y-6">
              <img src={USA} alt="USA" />
              <p>USA</p>
              <p>188 Spear st #350, San Francisco, CA 94105 United States</p>
            </div>
          </div>
          <div className="mt-14 space-y-6">
            <img src={UAE} alt="UAE" />
            <p>UAE</p>
            <p>
              Office No.2042, ABN Group, 20th Floor,
              <br /> Burjuman Business Tower,
              <br /> Al Mankhool, Burdubai Dubai.
            </p>
          </div>
        </div>

        <div className="pt-10 px-10 flex-1 bg-neutral-900/40 rounded-xl p-6 border border-gray-600">
          <h2 className="text-white text-xl font-semibold mb-6">
            Your Vision, Our Mission: Let's Shape Success Together.
          </h2>

          {/* Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full bg-neutral-800 text-white px-4 py-3 rounded-md focus:outline-none border border-neutral-700 placeholder-gray-300"
            />

            <input
              type="text"
              placeholder="Company Name"
              className="w-full bg-neutral-800 text-white px-4 py-3 rounded-md focus:outline-none border border-neutral-700 placeholder-gray-300"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-neutral-800 text-white px-4 py-3 rounded-md focus:outline-none border border-neutral-700 placeholder-gray-300"
            />

            <input
              type="text"
              placeholder="Contact Number"
              className="w-full bg-neutral-800 text-white px-4 py-3 rounded-md focus:outline-none border border-neutral-700 placeholder-gray-300"
            />

            <textarea
              rows="4"
              placeholder="Describe Your Requirement"
              className="w-full bg-neutral-800 text-white px-4 py-3 rounded-md focus:outline-none border border-neutral-700 placeholder-gray-300 resize-none"
            ></textarea>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <input type="checkbox" className="accent-blue-500" />
                Click here to quickly get portfolio in your inbox
              </label>

              <div className="flex items-center gap-2">
                <span className="text-white font-semibold">5 + 3</span>
                <input
                  type="text"
                  className="w-12 bg-neutral-800 text-white px-2 py-1 rounded-md border border-neutral-700 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition duration-200"
            >
              Request Proposal
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact
