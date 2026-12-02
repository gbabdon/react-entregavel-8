export default function Card({ children }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded p-6 shadow">
      {children}
    </div>
  );
}
