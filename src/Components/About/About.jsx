import React from "react";
import AboutImg from "../../assets/7358653-removebg-preview.png";
import {IoArrowForward} from "react-icons/io5";
const About = () => {
  return (
    <div
      id="About"
      className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12"
    >
      <div>
        <h2 className="text-2xl md:text-4xl font-bold">About</h2>
        <div className="md:flex flex-wrap flex-col md:flex-row items-center">
          <img className="md:h-80" src={AboutImg} alt="About img" />

          <ul>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Frontend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                Proficient in React.js, Next.js, Tailwind CSS, Bootstrap, HTML, CSS, and JavaScript, 
  with a strong ability to develop responsive, modern, and user-centric web interfaces.
                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                Programming Languages
                </h1>
                <p className="text-sm md:text-md leading-tight">
                Proficient in JavaScript, Python, and SQL, with a solid foundation in programming concepts, and problem-solving techniques.

                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                Tools & Technologies
                </h1>
                <p className="text-sm md:text-md leading-tight">
                Experienced with Git and GitHub for version control and collaboration, along with working knowledge of REST APIs.
                </p>
              </span>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;