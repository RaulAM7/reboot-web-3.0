import Link from 'next/link'

function CheckboxInput ({ label, label2, value, handleChange, autofocus, route = null }) {
  return (
    <div className="relative flex gap-x-3">
      <div className="flex h-6 items-center">
        <input
          type="checkbox"
          checked={value}
          onChange={handleChange}
          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
          autoFocus={autofocus}
        />
      </div>
      <div className="">
        <label htmlFor="consentimiento" className="font-medium text-md text-gray-900">
          {label}
          {
            route &&
            <Link href={route} className="text-secondary hover:text-primary" target="_blank">
              {label2}
            </Link>
          }
        </label>
      </div>
    </div>
  )
}

export default CheckboxInput
