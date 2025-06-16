import { useState } from "react";
import { Eye, EyeOff } from "lucide-react"; // Example icons from lucide-react
import { twMerge } from "tailwind-merge";
import { InputProps } from "./controlledInput";

function PasswordInput({
  type,
  ref,
  error,
  isBigger,
  required,
  placeholder,
  ...props
}: InputProps) {
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  const inputType = type === "password" && isPasswordVisible ? "text" : type;

  return (
    <div className="relative w-full">
      <input
        type={inputType}
        ref={ref as React.RefObject<HTMLInputElement>}
        className={twMerge(
          "w-full p-2 text-sm border rounded-md appearance-none pr-10",
          error
            ? "border-red-500 focus:border-red-500"
            : "border border-gray-300 focus:border-black focus:border-2",
          isBigger ? "h-12" : "h-9",
          type === "number"
            ? "appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            : ""
        )}
        required={required}
        placeholder={placeholder}
        {...props}
      />

      {type === "password" && (
        <button
          type="button"
          className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-700"
          onClick={() => setPasswordVisible(!isPasswordVisible)}
        >
          {isPasswordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      )}
    </div>
  );
}

export default PasswordInput;
