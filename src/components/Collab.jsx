import img3 from "../images/img3.png";

const Collab = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${img3})`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh", 
        width: "100%",
      }}
      className="-mt-20"
    ></div>
  );
}

export default Collab
