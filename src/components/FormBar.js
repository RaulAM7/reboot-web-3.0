import Image from 'next/image'

export default function FormBar () {
  return (
    <div className="bg-black max-width-full h-16">
      <Image
        className="block h-16 w-auto m-auto pt-5"
        src="/logo_reboot.svg"
        height="50"
        width="200"
        priority
        alt="Reboot Academy Logo"
      />
    </div>
  )
}
