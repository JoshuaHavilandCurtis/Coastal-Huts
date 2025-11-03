export default function HeroForm() {
  return (
    <form className="flex flex-col sm:flex-row bg-white/90 backdrop-blur-md rounded-xl overflow-hidden shadow-lg">
      <div className="flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-gray-300 p-3 flex-1">
        <span className="text-gray-500">🔍</span>
        <input
          type="text"
          placeholder="Destination or property"
          className="w-full bg-transparent focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-gray-300 p-3 flex-1">
        <span className="text-gray-500">📅</span>
        <input
          type="text"
          placeholder="Select dates"
          className="w-full bg-transparent focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-gray-300 p-3 flex-1">
        <span className="text-gray-500">👥</span>
        <input
          type="text"
          placeholder="Guests"
          className="w-full bg-transparent focus:outline-none"
        />
      </div>

      <button
        type="button"
        className="bg-green-600 text-white font-semibold px-6 py-3 hover:bg-green-700 transition-colors"
      >
        Search
      </button>
    </form>
  );
}
