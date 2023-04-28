function CheckboxInput ({ label, value, handleChange, autofocus }) {
  return (
    <div className="relative flex gap-x-3 ml-5">
      <div className="flex h-6 items-center">
        <input
          type="checkbox"
          checked={value}
          onChange={handleChange}
          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
          autoFocus={autofocus}
        />
      </div>
      <div className="text-sm leading-6">
        <label htmlFor="consentimiento" className="font-medium text-gray-900">
          {label}
        </label>
      </div>
    </div>
  )
}

export default CheckboxInput
