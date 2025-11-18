import angular from "../images/angularJS.png";
import css3 from "../images/css3.png";
import html5 from "../images/html-5.png";
import react from "../images/react.png";
import vue from "../images/vue.png";
import javascript from "../images/javascript.png";

const Technologies = () => {
  return (
    <div className="pr-22 w-full min-h-screen text-white">
      <div className="ml-34">
        <h1 className="text-5xl font-semibold">
          Absolutely, We have thoroughly mastered the technologies you prefer.
        </h1>
        <p className="mt-10 text-xl">
          Our exceptionally skilled IT specialists are proficient in both
          classic and modern programming languages, as well as frameworks. We
          aim for excellence, choosing only the top-tier candidates when
          selecting our IT specialists.
        </p>
      </div>
      <div className="flex mt-14 pl-34">
        <div className=" flex-1 space-y-4">
          <div className="py-6 px-4 w-3/4 bg-neutral-900 rounded-lg flex justify-between">
            <p className=" ">Frontend Programming Language</p>
          </div>

          <div className="px-4 mt-7 w-3/4 rounded-lg space-y-6">
            <hr
              className="border-0 h-[2px] w-full"
              style={{
                background:
                  "linear-gradient(to right, black, rgba(255,255,255,0.8), white, rgba(255,255,255,0.8), black)",
              }}
            />
            <p className=" ">Backend Programming Language</p>
          </div>

          <div className="px-4 mt-7 w-3/4 rounded-lg space-y-6">
            <hr
              className="border-0 h-[2px] w-full"
              style={{
                background:
                  "linear-gradient(to right, black, rgba(255,255,255,0.8), white, rgba(255,255,255,0.8), black)",
              }}
            />
            <p className=" ">Mobile</p>
          </div>
          <div className="px-4 mt-7 w-3/4 rounded-lg space-y-6">
            <hr
              className="border-0 h-[2px] w-full"
              style={{
                background:
                  "linear-gradient(to right, black, rgba(255,255,255,0.8), white, rgba(255,255,255,0.8), black)",
              }}
            />
            <p className=" ">Big Data</p>
          </div>
        </div>
        <div className="px-20 flex-1 space-y-8">
          <div className="flex gap-4">
            <div className="flex-1 space-y-4">
              <div className="p-4 w-full bg-neutral-900 rounded-lg flex gap-4 items-center justify-center">
                <img src={html5} alt="" className="h-10" />
                <p className=" ">HTML5</p>
              </div>
              <div className="p-4 w-full bg-neutral-900 rounded-lg flex gap-4 items-center justify-center">
                <img src={vue} alt="" className="h-9" />
                <p className=" ">Vue</p>
              </div>
              <div className="p-4 w-full bg-neutral-900 rounded-lg flex gap-4 items-center justify-center">
                <img src={javascript} alt="" className="h-10" />
                <p className=" ">JavaScript</p>
              </div>
            </div>
            <div className=" flex-1 space-y-4">
              <div className="p-4 w-full bg-neutral-900 rounded-lg flex gap-4 items-center justify-center">
                <img src={css3} alt="" className="h-10" />
                <p className=" ">CSS3</p>
              </div>
              <div className="p-4 w-full bg-neutral-900 rounded-lg flex gap-4 items-center justify-center">
                <img src={angular} alt="" className="h-10" />
                <p className=" ">Angular</p>
              </div>
              <div className="p-4 w-full bg-neutral-900 rounded-lg flex gap-4 items-center justify-center">
                <img src={react} alt="" className="h-9" />
                <p className=" ">React</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Technologies
