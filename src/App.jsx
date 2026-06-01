import { Bounce } from "./components/Bounce";
import { HoverEffect } from "./components/HoverEffect";
import { Ping } from "./components/Ping";
import { Pulse } from "./components/Pulse";
import { Spin } from "./components/Spin";
import { Title } from "./components/Title";


function App() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 justify-items-center gap-12 p-12">
      <Title text="Tailwind CSS Animations" />
      <Spin />
      <Bounce />
      <Pulse />
      <Ping />
      <HoverEffect />
    </section>
  )
};

export default App;