import Naklogo from '/logo.png'

export default function Footer() {
    const year = new Date().getFullYear();

    return(
        <div className="w-screen bg-primary text-white p-4" id='footer'>

            <div className="py-4">
                <div className="flex md:justify-evenly md:items-center ">
                    <div className='text-sm flex flex-col items-start '>
                        <div className='text-xl'>Say yes to new Space Adventure</div>
                        <div className='text-gray-500 hover:text-gray-400' >About</div>
                        <div className='text-gray-500 hover:text-gray-400' >Out team</div>
                        <div className='text-gray-500 hover:text-gray-400' >Events</div>
                        <div className='text-gray-500 hover:text-gray-400' >Information</div>
                        <div className='text-gray-200 hover:text-buttond' >Phone: 921067xxxx </div>
                        <div className='hover:text-buttond'>
                            <a href="mailto:spaceroot@mail.com">spaceroot@mail.com</a>
                        </div>
                    </div>
                    <div className='w-40'>
                        <img src={Naklogo} alt="Spaceroot Logo" />
                    </div>
                </div>
            </div>

            <div className=" py-4">
                <div>Copyright © {year} Spaceroot</div>
                <div>All Righst Reserved.</div>
            </div>

        </div>
    )
}