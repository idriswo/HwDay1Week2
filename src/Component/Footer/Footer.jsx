import imglogo1 from "../../assets/images/facebook.png"
import imglogo2 from "../../assets/images/instagram.png"
import imglogo3 from "../../assets/images/twitter.png"
import imglogo4 from "../../assets/images/linkedin.png"

import imh10 from '../../assets/section.images/logo (4).png'
  


export default function Footer(){
    return <>
    <div className="bg-[#F5F5F5] w-[100%] h-[400px]">
        <div className="flex justify-around pt-[80px]">
            <div >
                <img src={imh10} alt="" />
                <h1 className="text-[16px] w-[270px] h-[66px] mt-[10px] mb-[30px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</h1>
                <div className="flex gap-[20px]">
                    <img src={imglogo1} alt="" />
                    <img src={imglogo2} alt="" />
                    <img src={imglogo3} alt="" />
                    <img src={imglogo4} alt="" />
                </div>
            </div>
            <div> 
                <h1 className="text-[black] font -bold text-[22px]">Opening Restaurant</h1>
                <h1 className="w-[216px] h-[20px] mt-[10px] text-[16px] text-[#888888] mb-[10px]">Sa - We: 09:00am - 10:00pm</h1>
                <h1 className="w-[216px] h-[20px] text-[16px] text-[#888888] mb-[10px]">Thursday: 09:00am - 05:00pm</h1>
                <h1 className="w-[216px] h-[20px] text-[16px] text-[#888888] mb-[10px]">Friday: Closed</h1>
            </div>
             <div>
                <h1 className="text-[black] font-bold text-[22px]">User Link</h1>
                <h6 className="text-[16px] mt-[10px] text-[#888888] mb-[10px]">About us</h6>
                <h6 className="text-[16px] text-[#888888] mb-[10px]">Contact us</h6>
                <h6 className="text-[16px] text-[#888888] mb-[10px]">Order deliver</h6>
                <h6 className="text-[16px] text-[#888888] mb-[10px]">Payment & Tax</h6>
                <h6 className="text-[16px] text-[#888888] mb-[10px]">Terms of server</h6>
            </div>
            <div>
                <h1 className="text-[black] font-bold text-[22px]">Contact Us</h1>
                <h1 className="w-[156px] text-[16px] text-[#888888] mt-[10px]">543 Country Club Ave,NC 27587, London, UK+1259 6541120</h1>
                <input className="border-[1px solid gray] w-[270px] h-[50px] rounded-[10px] pl-[10px] mt-[20px]" type="text" placeholder="Enter your email..."/>
            </div>
        </div>

    </div>
    
    </>
}