export default function Heading ({ text }) {
  return (
    <div className="bg-black">
      <div className="wrapper">
        <h2 className="bg-black text-white text-lg py-2 px-5 md:px-7 lg:px-3 font-medium uppercase">{text}</h2>
      </div>
    </div>
  )
};
