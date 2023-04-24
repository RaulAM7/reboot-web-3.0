export default function Heading ({ text }) {
  return (
    <div className="bg-black h-14 lg:h-[72px] flex items-center">
      <div className="lg:ml-20">
        <h2 className="bg-black text-white text-lg py-2 px-5 md:px-7 lg:px-3 font-medium uppercase">{text}</h2>
      </div>
    </div>
  )
};
