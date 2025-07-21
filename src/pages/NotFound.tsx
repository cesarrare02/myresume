const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          ¡Tailwind está funcionando! 🎉
        </h1>
        <p className="text-gray-600">
          Opps the page you're trying to reach doesn't exist
        </p>
      </div>
    </div>
  );
};

export default NotFound;
