const fieldStyles =
  "w-full rounded border border-gray-400 bg-transparent px-3 py-2";

type InputFieldProps = React.ComponentProps<"input"> & {
  label: string;
  name: string;
};

export function InputField({ label, name, ...props }: InputFieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block">
        {label}
      </label>
      <input id={name} name={name} className={fieldStyles} {...props} />
    </div>
  );
}

type SelectFieldProps = React.ComponentProps<"select"> & {
  label: string;
  name: string;
  placeholder: string;
  options: { value: string; label: string }[];
};

export function SelectField({
  label,
  name,
  placeholder,
  options,
  ...props
}: SelectFieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block">
        {label}
      </label>
      <select
        id={name}
        name={name}
        className={fieldStyles}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-black">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
