// import { useInView, animated } from '@react-spring/web'

import { useRef } from "react";
import { motion , useInView } from "framer-motion";
// import './por.css'

import homehead from "../assets/homehead.json"

export default function Por() {
    // const [ref, springs] = useInView(
    // //     {
    // //     from: { x: -100 },
    // //     to: { x: 0 },
    // // }

    // () => ({
    //     from: {
    //       opacity: 0,
    //       x: -100,
    //     },
    //     to: {
    //       opacity: 1,
    //       x: 0,
    //     },
    //     config:{
    //         duration:700
    //     }
    //   })

    // )


    const names = ['James', 'Paul', 'John', 'Ringo'];

    function Section({ children }) {
        const ref = useRef(null);
        const isInView = useInView(ref, { once: true });

        return (
            <div ref={ref} style={{
                transform: isInView ? "none" : "translateX(-200px)",
                opacity: isInView ? 1 : 0,
                transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
            }}
                className="bg-indigo-600 h-48 w-48 rounded-md ">{children}</div>
        );
    }

    return (
        <div className="w-full bg-primary text-white relative" id='team'>
            {/* <div className='absolute inset-0 bg-herofrnt bg-cover backdrop:blur-3xl'></div> */}
            <div className="">
                <div className="text-[8vw] font-semibold">Our Heads</div>
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-4 sm:grid-cols-2 place-items-center gap-8">
                        {/* {names.map(name=>(
                            <animated.div className="bg-[#ff6d6d] h-48 w-48 rounded-md" ref={ref} style={springs}>{name}</animated.div>
                        ))} */}
                        {/* <animated.div className="bg-indigo-600 h-48 w-48 rounded-md " ref={ref} style={springs}></animated.div>
                        <animated.div className="bg-indigo-600 h-48 w-48 rounded-md " ref={ref} style={springs}></animated.div>
                        <animated.div className="bg-indigo-600 h-48 w-48 rounded-md " ref={ref} style={springs}></animated.div>
                        <animated.div className="bg-indigo-600 h-48 w-48 rounded-md " ref={ref} style={springs}></animated.div> */}

                        {/* <div className="bg-indigo-600 h-48 w-48 rounded-md "></div>
                        <div className="bg-indigo-600 h-48 w-48 rounded-md "></div>
                        <div className="bg-indigo-600 h-48 w-48 rounded-md "></div>
                        <div className="bg-indigo-600 h-48 w-48 rounded-md "></div> */}


                        {homehead.map((person, index) => (
                            <Section className="bg-indigo-600 h-70 w-70 rounded-md relative" key={index} >
                                <motion.div
                                    whileHover={{ scale: 1.2 }}
                                >
                                    <img className="rounded-t-md" src={person.photoUrl} alt={person.name} />
                                    <div className="flex flex-col gap-1">
                                        <h2 className="font-bold" >{person.name}</h2>
                                        <div className="bg-blue-600 top-1 rounded-md p-[0.1rem] opacity-70 font-bold ">{person.postion}</div>
                                    </div>
                                </motion.div>
                            </Section>
                        ))}

                    </div>
                </div>
            </div>
        </div>
    )
}