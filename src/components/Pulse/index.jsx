import { Title } from "../Title"


const Pulse = () => {
  return (
    <section className="flex flex-col gap-6 items-center">
      <Title text="Pulse" />
      <div className="w-24 h-24 bg-pink-400 rounded-xl shadow-[0px_0px_32px] shadow-pink-500 animate-pulse">

      </div>
    </section>
  )
}

export { Pulse };