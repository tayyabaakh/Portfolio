import React from 'react'
import Marquee from "react-fast-marquee";
import Image from 'next/image';

const Skills = () => {
  // Keeping the gradient style cleaner by putting it in a variable, 
  // or you could use your main container's gradient style.
  const cardBackground = {
    background: "linear-gradient(90deg, rgba(2,0,36,1) 0%, rgba(9,9,121,1) 35%, rgba(0,212,255,1) 100%)"
  };

  return (
    <>
      <div className="flex items-center justify-center relative">
        <div className="w-1/2 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent absolute top-1/2 left-0 right-0 mx-auto" />
      </div>

      <div 
        id='skills' 
        className="w-full min-h-screen"
        style={{
          background: "linear-gradient(90deg, rgba(2,0,36,1) 0%, rgba(9,9,121,1) 35%, rgba(0,212,255,1) 100%)"
        }}
      >
        {/* Heading */}
        <div className="flex items-center justify-center pt-40">
          <div className='w-1/15 h-px from-transparent via-pink-400 to-transparent bg-gradient-to-r'></div>
          <span className='text-4xl text-pink-500 font-bold'>Skills</span>
          <div className='w-1/15 h-px from-transparent via-pink-400 to-transparent bg-gradient-to-r'></div>
        </div>

        {/* Scrollable Skills Section */}
        <div className='p-20'>
          <Marquee
            gradient={false}
            speed={80}
            pauseOnHover={true}
            pauseOnClick={true}
            delay={0}
            play={true}
            direction='left'
          > 
            <div className='flex gap-6 pr-6'>
              
              {/* HTML
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/html.png' alt='HTML' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>HTML</h1>
              </div>

              {/* CSS */}
              {/* <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/css.svg' alt='CSS' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>CSS</h1>
              </div>  */}

              {/* JavaScript */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/javascript.png' alt='JavaScript' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>JavaScript</h1>
              </div>

              {/* React.js */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/react.png' alt='React.js' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>React.js</h1>
              </div>

              {/* Next.js */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/nextjs.png' alt='Next.js' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>Next.js</h1>
              </div>

              {/* Tailwind CSS */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/tailwind.png' alt='Tailwind CSS' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>Tailwind CSS</h1>
              </div>

              {/* NEW: Node.js */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/nodejs.jpg' alt='Node.js' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>Node.js</h1>
              </div>

              {/* NEW: Express.js */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/express.jpg' alt='Express.js' width={80} height={80} className='object-contain invert' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>Express.js</h1>
              </div>

              {/* NEW: MongoDB */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/mongodb.png' alt='MongoDB' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>MongoDB</h1>
              </div>

              {/* React Native */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/reactnative.png' alt='React Native' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>React Native</h1>
              </div>

              {/* Firebase */}
              <div style={cardBackground} className='w-40 h-40 rounded flex flex-col items-center justify-center flex-shrink-0 p-4 gap-2'>
                <div className="w-20 h-20 relative flex items-center justify-center">
                  <Image src='/firebase.png' alt='Firebase' width={80} height={80} className='object-contain' />
                </div>
                <h1 className='text-center font-bold text-amber-50 text-sm'>Firebase</h1>
              </div>

            </div>
          </Marquee>
        </div>
      </div>
    </>
  )
}

export default Skills