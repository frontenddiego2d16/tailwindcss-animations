

const Container = ({ children }) => {
  return (
    <section className="flex flex-col gap-6 items-center">
      {children}
    </section>
  )
}

export { Container };