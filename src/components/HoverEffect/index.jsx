import { Container } from "../Container";
import { Title } from "../Title";


const HoverEffect = () => {
  return (
    <Container>
      <Title text="Hover Effect" />

      <button className="bg-sky-300 shadow-[0px_0px_32px] shadow-sky-500 text-black font-semibold px-5 py-3 rounded-lg transition-all duration-300 hover:scale-110 animate-pulse hover:animate-none cursor-pointer">
        Hover me
      </button>

      <button className="px-6 py-3 bg-indigo-500 text-white rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-amber-300 cursor-pointer ease-in-out">
        Hover me
      </button>

      <div className="bg-cyan-400 shadow-[0px_0px_32px] shadow-sky-500 text-black font-semibold px-5 py-3 rounded-lg transition ease-in-out duration-500 cursor-pointer  hover:bg-green-400 hover:text-red-500 mt-6
      ">
        Smooth Color Transition
      </div>
    </Container>
  )
}

export { HoverEffect };