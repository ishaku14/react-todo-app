export default function Footer({ taskRemaining }) {
  return (
    <footer className="flex justify-between items-center bg-background mt-6 w-full p-4 border-t border-t-gray-300">
      <p className="text-[12px]"><span className="text-bold">{taskRemaining}</span> tasks remaining</p>
      {/* <p className="text-[12px]">CLEAR COMPLETED</p> */}
    </footer>
  )
}
