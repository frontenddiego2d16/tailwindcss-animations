

const Title = ({text}) => {
  return (
    <h1
      className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-green-500 to-pink-500 bg-size-[200%_100%]  text-5xl font-bold drop-shadow-lg drop-shadow-purple-400 animate-skeleton-cyberpunk">
      {text}
    </h1>
  )
}

export { Title };