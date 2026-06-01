import { Title } from "../Title";


const Ping = () => {
  return (
    <section className="flex flex-col gap-6 items-center">
      <Title text="Ping" />
      <div className="relative flex h-10 w-10 bg-sky-500 rounded-full">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
      </div>
    </section>
  )
}

export {Ping};