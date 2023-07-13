export default function FormHeader ({ title, desc }) {
  return (
    <>
      <div className="pt-10 pb-12 gradient-vert ">
        <h1 className="text-5xl sm:text-7xl font-extrabold leading-[65px] my-2 text-center text-white">{title}</h1>
        <h3 className="text-2xl mt-6 text-center text-white font-extralight">
          {desc}
        </h3>
      </div>
    </>
  )
}
