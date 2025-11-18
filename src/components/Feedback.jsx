import quote from "../images/quote.png";
import img7 from "../images/img7.png";
import LeftArrow from '../icons/LeftArrow';
import RightArrow from '../icons/RightArrow';

const Feedback = () => {
  return (
    <div className="mt-20 pl-28 pr-22 w-full min-h-screen text-white relative">
      <div className="ml-34">
        <h1 className="text-5xl font-semibold">
          Hear It from Those Who Matter Most
        </h1>
        <p className="mt-10 text-xl">
          Offshore development services refers to the practice of hiring a
          remote team or a software development <br /> company in a different
          company to help reduce development costs
        </p>
      </div>

      <div className="mt-10 flex items-center justify-between gap-10">
        <div className="bg-gray-600 w-12 h-9 rounded-full flex items-center justify-center">
          <LeftArrow size={28} />
        </div>
        <div className=" ml-20 p-10 text-white w-full border border-amber-400 rounded-xl space-y-5">
          <img src={quote} alt="" className="mx-auto" />
          <p className="text-center">
            I wanted to redesigning and revamp the website of my institution. I
            contacted Nextwebi and they understood the vision of an organization
            and through several discussions and timely suggestions, the website
            was delivered and deployed successfully. Nextwebi, Without a doubt
            they have what it takes to make a great web application, not to
            mention with a competitive price too. Now on seeing the end product
            I am satisfied and know that the web app is in safe hands. Thank you
            to the entire team.
          </p>
          <div className="h-[2px] w-full bg-gradient-to-r from-blue-400 to-green-600"></div>

          <img src={img7} alt="" />
        </div>
        <div className="mr-10 bg-blue-500 w-12 h-9 rounded-full flex items-center justify-center">
          <RightArrow size={28} />
        </div>
      </div>

      <div className="mt-10 flex gap-3 absolute left-1/2 -translate-x-1/2">
        <div className="bg-blue-500 h-1.5 w-7 rounded-full"></div>
        <div className="bg-white h-1.5 w-4 rounded-full"></div>
        <div className="bg-white h-1.5 w-4 rounded-full"></div>
      </div>
    </div>
  );
};

export default Feedback
