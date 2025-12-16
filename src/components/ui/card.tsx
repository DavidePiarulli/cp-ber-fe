import * as React from "react";

export function Card(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className = "", ...rest } = props;
  return <div className={"rounded-2xl border bg-white p-4 shadow-sm " + className} {...rest} />;
}