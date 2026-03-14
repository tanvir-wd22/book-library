import heroImg from '../assets/hero_img.jpg';
const Banner = () => {
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen rounded-3xl">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img src={heroImg} className="max-w-sm rounded-lg shadow-2xl" />
          <div>
            <h1 className="text-5xl font-bold mb-5">
              Books to freshen up <br /> your bookshelf
            </h1>

            <button className="btn btn-success">View the list</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
