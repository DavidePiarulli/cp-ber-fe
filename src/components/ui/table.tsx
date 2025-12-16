import * as React from "react";

export function Table(props: React.TableHTMLAttributes<HTMLTableElement>) {
  const { className = "", ...rest } = props;
  return <table className={"w-full text-sm " + className} {...rest} />;
}