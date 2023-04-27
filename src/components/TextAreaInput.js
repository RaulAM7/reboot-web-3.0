export default function TextAreaInput ({ label, value, placeholder, handleChange }) {
  return (
    <div className="col-span-full">
      <label className="block text-xl font-bold font-medium leading-6 text-gray-900 mt-5">
        {label}
      </label>
      <div className="mt-2">
        <textarea
          id="about"
          name="about"
          rows={3}
          className="resize-none block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
          value={value}
          placeholder={placeholder}
          onChange={handleChange}
        />
      </div>
    </div>
  )
}
