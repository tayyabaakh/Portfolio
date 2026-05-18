import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <div
    id="about"
     style={{ 
          background: "linear-gradient(90deg,rgba(2, 0, 36, 1) 0%, rgba(9, 9, 121, 1) 35%, rgba(3, 7, 18, 1) 100%)"}}
    
      className="py-40 px-
      10"
    >
        
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-10 md:space-y-0">
        {/* Text Section */}
        
        <div className="md:w-1/2 md:ml- sm:p-10 p-9 ">
        
          <h1 className="text-pink-500 font-bold text-4xl pb-6 sm:text-center lg:text-left">Who I am?</h1>
       <p className="text-amber-50 leading-7 sm:text-center lg:text-left">
  Hi, I'm <span className="text-[#16f2b3] font-bold">Tayyaba Akhter</span>, a dedicated 
  <span className="font-semibold text-white"> MERN Stack Software Engineer</span> with a passion for 
  solving complex architectural and algorithmic challenges. As a Computer Science undergraduate, I thrive on 
  turning intricate logic problems into seamless, high-performance digital solutions. 
  My core expertise centers around the <span className="font-semibold text-white">JavaScript ecosystem</span>, 
  where I actively architect scalable web and mobile applications using <span className="font-semibold text-white">React.js, Next.js, Node.js, Express, MongoDB,</span> and <span className="font-semibold text-white">React Native</span>. 
  Beyond writing optimized code, I am highly interested in software engineering workflows and team dynamics, constantly bridging technical execution with strategic planning. I am currently open to freelancing opportunities and engineering roles where I can leverage my problem-solving mindset to drive product innovation.
</p>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center">
          <Image
            src="/pinkTheme-girl.svg"
            width={300}
            height={300}
            alt="Illustration"
            className="rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
