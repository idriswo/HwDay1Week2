// import Button from "../Shared/Button.jsx";


export default function Card(props) {
    const {
        avatar,
        text,
        text1
    } = props;

    return (
        <div  className={`border-[1px] w-[370px]   rounded-2xl ml-[10px] mt-[50px]  flex flex-col gap-[15px] items-center p-[30px]`}>
      <img className="" src={avatar} alt="" />
      <div className="">
        <h2 className="text-[black] font-bold text-center">{text}</h2>
        <h1 className="w-[330px] h-[75px] text-[16px] text-[#888888] text-center ml-[20px]">{text1}</h1>
      </div>
      
    </div >
  );
}