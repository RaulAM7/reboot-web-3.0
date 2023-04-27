
export default function TextInput ({ label, value, name, placeholder, autofocus, handleChange }) {
  return (
    <div className="sm:col-span-3">
      <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
        {label}
      </label>
      <div className="mt-2">
        <input
          type="text"
          name={name}
          autoFocus={autofocus}
          value={value}
          placeholder={placeholder}
          className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
          onChange={handleChange}
        />
      </div>
    </div>
  )
}
