import Button from "../Shared/Button.jsx";
import { CircleChevronRight } from 'lucide-react';
import imgSushi from '../../assets/section.images/Product image.png'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInvision } from "react-icons/fa";
import Section2 from "../Section2/Section2.jsx";
import imgIcon1 from '../../assets/section.images/icon (3).png'
import imgIcon2 from '../../assets/section.images/icon (4).png'
import imgIcon3 from '../../assets/section.images/icon (5).png'


import Card from "../Card/Card.jsx";


import imgIcon10 from '../../assets/section.images/image (9).png'

export default function Section() {
    return (
        <>
            <section className="max-w-[1560px] m-auto ">
                <div className="max-w-[1200px] m-auto flex justify-between ">
                    <div className="flex flex-col gap-[20px] items-start gap-[10px] w-[460px]">
                        <h1 className="text-[65px] font-bold">You Can Eat
                            Any Tasty
                            Food You Like.</h1>
                        <p className="text-[12px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                        <Button>
                            <div className="flex items-center gap-[8px]">
                                <p>Get Started</p>
                                <CircleChevronRight size={40} />
                            </div>
                        </Button>
                        <div className="flex gap-[25px]">
                            <FaFacebookF className="  text-[#F16214]" />
                            <FaInstagram className=" text-[#F16214]" />
                            <FaTwitter className=" text-[#F16214]" />
                            <FaInvision className=" text-[#F16214]" />
                        </div>
                    </div>
                    <div className="w-[600px]">
                        <img className="w-[900px] h-[700px] mt-[-85px]  ml-[-142px] absolute z-0" src={imgSushi} alt="" />
                    </div>
                </div>

                <div className="max-w-[1200px] m-auto flex justify-between items-center my-[100px]  shadow-2xl  p-[35px] rounded-tl-2xl rounded-br-[50px] ">
                    <Section2 img={imgIcon1} name={"Today 10:00am - 09:00pm"} time={"Working Time"} />
                    <Section2 img={imgIcon2} name={"Today 10:00am - 09:00pm"} time={"Working Time"} />
                    <Section2 img={imgIcon3} name={"Today 10:00am - 09:00pm"} time={"Working Time"} />
                </div>


                <div className="flex mt-[100px]">
                    <div>
                        <img src={imgIcon10} className="" alt="" />
                    </div>
                    <div className=" mt-[90px]">
                        <h1 className="text-[#F16214] text-[14px]">How to work</h1>
                        <h1 className="text-[black] font-bold w-[526px] text-[40px]">Food Is An Important Part Of
                            A Balanced Diet.</h1>
                        <h5 className="w-[570px] h-[139px] text-[16px] mt-[40px] mb-[60px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</h5>
                        <Button >
                            <div className="flex justify-between">
                                <h1 className="text-[white] text-[16px] pl-[20px] pt-[6px]">Learn More</h1>
                                {/* <img className="" src={arrow} alt="" /> */}
                            </div>
                        </Button>
                    </div>
                </div>

                <h5 className="text-[16px] text-center text-[#F16214]">Services</h5>
                <h1 className="text-[40px] text-center mt-[10px] text-[black] font-bold">Why Choose Our Favorite Food</h1>
                <div className="flex justify-around">
                    <Card avatar={imgIcon3} text={"Qualityfull Food"} text1={"But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born."} >
                    </Card>
                    <Card avatar={imgIcon2} text={"Healthy Food"} text1={"But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born."} >
                    </Card>
                    <Card avatar={imgIcon1} text={"Fast Delivery"} text1={"But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born."} >
                    </Card>
                </div>


                <div className="max-w-[1200px] m-auto mt-[100px]">
                   

                </div>




            </section>



        </>
    )
}
