import img8 from "../images/img8.png"
import img9 from "../images/img9.png";
import img10 from "../images/img10.png";
import icon from "../images/icon.png";

const Blog = () => {
  return (
    <div className="p-20 w-full min-h-screen text-white">
      <h1 className="text-3xl">Related Blogs</h1>
      <div className="mt-20 flex gap-10 divide-x divide-neutral-800">
        <div className="pr-10">
          <img src={img8} alt="" className="rounded-lg" />
          <div className="mt-10 space-y-4">
            <h2 className="text-xl font-semibold">AI in Healthcare</h2>
            <p>
              Dr. Lisa Adams discusses how AI is revolutionizing <br />{" "}
              healthcare, from diagnostic tools to patient care.
            </p>
            <div className="flex gap-3">
              <a href="">Read More</a>
              <img src={icon} alt="" />
            </div>
          </div>
        </div>

        <div className="px-10">
          <img src={img9} alt="" className="rounded-lg" />
          <div className="mt-10 space-y-4">
            <h2 className="text-xl font-semibold">AI Ethics</h2>
            <p>
              Explore the ethical dilemmas and considerations <br /> surrounding
              AI with guest speaker Dr. Michael Turner.
            </p>
            <div className="flex gap-3">
              <a href="">Read More</a>
              <img src={icon} alt="" />
            </div>
          </div>
        </div>

        <div className="pl-10">
          <img src={img10} alt="" className="rounded-lg" />
          <div className="mt-10 space-y-4">
            <h2 className="text-xl font-semibold">
              Machine Learning Explained
            </h2>
            <p>
              Dive into the intricacies of machine learning with <br /> AI
              expert Sarah Davis.
            </p>
            <div className="flex gap-3">
              <a href="">Read More</a>
              <img src={icon} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blog
