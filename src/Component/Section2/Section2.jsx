
export default function Section2(props) {
    const {img, name, time}= props
  return (
    <div className="flex flex-col gap-[15px] items-center">
        <img className="w-[40px]" src={img} alt="" />
        <h3 className="text-[20px] font-bold">{name}</h3>
        <p className="text-[gray]">{time}</p>
    </div>
  )
}
