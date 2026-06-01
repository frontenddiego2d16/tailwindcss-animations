import { Title } from "../Title";

const Bounce = () => {
  return (
    <section className="flex flex-col gap-6 items-center">
      <Title text="Bounce" />

      <div className="flex flex-col items-center relative">
        <div className="w-12 h-12 bg-green-500 text-white rounded-full animate-bounce shadow-lg shadow-green-500">
        </div>

        <div
          class="w-10 h-1 bg-green-500 shadow-xs shadow-green-500"
        ></div>
      </div>
    </section>
  )
}

export { Bounce };