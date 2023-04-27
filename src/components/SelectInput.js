import { v4 as id } from 'uuid'

export default function SelectInput ({ label, value, handleChange, options }) {
  return (
    <div className="sm:col-span-3">
      <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
        {label}
      </label>
      <div className="mt-2">
        <select
          className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary sm:max-w-xs sm:text-sm sm:leading-6"
          value={value}
          onChange={handleChange}
        >
          {
            options.map(option => {
              return <option key={id()} value={option}>{option}</option>
            })
          }
        </select>
      </div>
    </div>
  )
}
