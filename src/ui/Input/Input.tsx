import type { InputProps } from "./Input.types";

export function Input({ id, label, ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label != undefined && (
        <label
          htmlFor={id}
          className="block text-sm/6 font-medium text-gray-900"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        name={id}
        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
        {...props}
      />
    </div>
  );
}
