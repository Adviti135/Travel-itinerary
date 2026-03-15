function SliderInput({ label, name, value, min, max, onChange }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm text-white">
        <span>{label}</span>
        <span className="text-purple-400 font-medium">{value}</span>
      </div>

      <input
        type="range"
        name={name}
        min={min}
        max={max}
        value={value}
        onChange={onChange}
        className="w-full accent-purple-500 cursor-pointer"
      />
    </div>
  );
}

export default SliderInput;