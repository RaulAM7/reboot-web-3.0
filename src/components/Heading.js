export default function Heading ({ text }) {
  return (
    <div className="bg-black">
      <div className="wrapper">
        <h2 className="bg-black text-white text-lg py-2 font-medium uppercase">{text}</h2>
      </div>
    </div>
  )
};
