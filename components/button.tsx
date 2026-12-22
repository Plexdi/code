export function Button(props: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="w-full cursor-pointer rounded bg-blue-700 px-3 py-2 font-medium text-white hover:bg-blue-800"
      {...props}
    />
  );
}
