"use client";

export default function SplitHeading({
  text,
  className = "",
  as = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const Tag = as;
  return <Tag className={`font-display tracking-tight ${className}`}>{text}</Tag>;
}
