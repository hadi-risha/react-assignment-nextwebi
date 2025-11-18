import img6 from '../images/img6.png'
import imgvector2 from "../images/vector2.png";
import vector from "../images/vector.png";
import DownArrow from '../icons/DownArrow';
import RightArrow from '../icons/RightArrow';

const DevelopmentTeam = () => {
  return (
    <div className="py-10 px-14 w-full min-h-screen text-white flex">
      <div className="flex flex-col gap-6 flex-1 ">
        <h1 className="text-5xl font-medium">
          Offshore Dedicated
          <br /> Development Team for Your
          <br /> Project Requirements
        </h1>
        <p className="text-lg">
          Nextwebi is a leading offshore software development
          <br /> company we save you from hiring hassle and deploy a team <br />{" "}
          of dedicated{" "}
        </p>
        <div className="p-10 w-2/4 bg-neutral-800 text-white rounded-lg flex flex-col gap-7">
          <img src={img6} alt="" className="w-10 h-10 object-contain" />

          <p className="font-semibold">
            Let's begin with a no-obligation <br /> conversations.
          </p>

          <div className="flex justify-between items-center">
            <button className="p-2 bg-blue-600 rounded-lg text-white">
              Request a Quote
            </button>
            <img
              src={imgvector2}
              alt=""
              className="w-8 h-8 object-contain"
              style={{ filter: "brightness(0) saturate(100%)", opacity: 0.8 }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-8">
        <div className="p-10 bg-neutral-800 rounded-lg flex flex-col gap-7">
          <div className="flex justify-between">
            <p className="text-lg font-semibold">
              Offshore software development team deployment
            </p>
            <DownArrow size={28} />
          </div>

          <p>
            At Nextwebi, offshore software development firm we entail deploying
            a team at a different location to help you meet your technological
            requirements. The software industry is ramping up at a faster pace
            across the globe creating fierce competition and increasing the cost
            of running the business. Inevitably, Onsite-Offshore Software
            Development emerged as a solution for many businesses looking to
            build custom services to tackle the problems arising timely.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <img src={vector} alt="" className="h-2.5 w-3" />
              <p>Enhanced business process quality</p>
            </div>

            <div className="flex items-center gap-4">
              <img src={vector} alt="" className="h-2.5 w-3" />
              <p>Flexible and scalable technological solutions</p>
            </div>

            <div className="flex items-center gap-4">
              <img src={vector} alt="" className="h-2.5 w-3" />
              <p>Technically proficient team of offshore software developers</p>
            </div>

            <div className="flex items-center gap-4">
              <img src={vector} alt="" className="h-2.5 w-3" />
              <p>On-time project delivery with high-security standards</p>
            </div>
          </div>
        </div>

        <div className="p-10 bg-neutral-800 rounded-lg flex flex-col gap-7">
          <div className="flex justify-between">
            <p className="text-lg font-semibold">
              Workflow post offshore software development team establishment
            </p>
            <RightArrow size={36} />
          </div>

          <p>
            Hire a dedicated offshore software development team with Nextwebi
            and expand your business outreach while cutting recruitment and
            infrastructure costs.
          </p>
        </div>

        <div className="p-10 bg-neutral-800 rounded-lg flex flex-col gap-7">
          <div className="flex justify-between">
            <p className="text-lg font-semibold">
              Cost of offshore development services
            </p>
            <RightArrow size={36} />
          </div>

          <p>
            Estimating the cost of offshore development services can be a tricky
            process as it depends on various factors in domain knowledge,
            industry expertise, and project knowledge. The components that
            influence the cost of offshore development services include:
          </p>
        </div>
      </div>
    </div>
  );
}

export default DevelopmentTeam
