import * as React from "react";

export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;
  return (
    <button
      className={
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium shadow-sm " +
        "bg-black text-white hover:opacity-90 disabled:opacity-50 " +
        className
      }
      {...rest}
    />
  );
}