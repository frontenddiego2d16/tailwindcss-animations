import { Title } from "../Title";

const Spin = () => {
  return (
    <section className="flex flex-col gap-6 items-center">
    <Title text="Spin"/>
      <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin shadow-lg shadow-purple-400">
      </div>
    </section>
  )
}

export { Spin };