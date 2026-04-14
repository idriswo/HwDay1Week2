
export default function Button(props) {
    const { children} = props
    return (
        <button className={`bg-[#F16214] flex items-center gap-[10px] px-[20px] py-[5px] rounded-[35px] text-[white]`}>
               {children}
        </button>
    )
}
