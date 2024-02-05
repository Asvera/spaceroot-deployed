import pl from '../assets/Planets/planet-5.png'
import { motion } from 'framer-motion'

export default function BAbout() {

    return (
        <div id='about'>
            <div className="w-full  p-12 bg-primary text-teal-50 flex flex-col items-center md:flex-row md:justify-evenly gap-6 ">
                <div className="flex justify-center">
                    <div className="border rounded-xl border-indigo-500 relative ">
                        <motion.img
                            animate={{ x: [0, 50, 0] }} initial={{ x: -10 }}  whileHover={{scale:1.4}}
                            transition={{ repeat: Infinity, duration: 10 }}
                            src={pl} alt="planet-5" className='absolute inset-0 left-8 -top-[20%]'
                        />
                        <div className="m-20 mt-32">
                            <div>Founded In</div>
                            <div className='text-xl'>2014</div>
                        </div>
                    </div>
                </div>
                <div className="right w-[20rem] rounded-3xl p-8 bg-gradient-to-r from-blue-800 to-gray-900 hover:from-yellow-400 hover:to-pink-400 hover:text-black">
                    <div className='z-0'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure sit recusandae totam consectetur blanditiis praesentium doloremque illo hic, vitae voluptatem velit, quidem fuga atque. Recusandae iusto quis ipsum nostrum a.
                    </div>
                </div>
            </div>
        </div>
    )
}