import imgMain from '../../assets/section.images/logo (4).png'
import Button from '../Shared/Button.jsx'

export default function Header() {
    return (
        <header className='max-w-[1560px] m-auto relative z-10'>
            <div className='max-w-[1200px] m-auto items-center flex gap-[150px] py-[20px] '>
                <img src={imgMain} alt="" />
                <div className='text-[17px] flex gap-[30px] items-center'>
                    <p className='font-bold text-[#F16214] '>Home</p>
                    <p>How to work</p>
                    <p>Services</p>
                    <p>Product</p>
                    <p>Contact</p>
                    <Button>Register</Button>
                </div>
            </div>

        </header>
    )
}
