const Home: React.FC = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-16">
      <img
        src="img.jpg"
        alt="Mountains"
        className="w-80 h-48 object-cover rounded-xl shadow-md"
      />
      <h1 className="text-4xl font-bold mt-8">Welcome to My Third Site</h1>
      <p className="mt-4 text-lg text-gray-600">
        A simple Next.js 15 + TailwindCSS demo site (TypeScript).
      </p>
    </section>
  )
}

export default Home
