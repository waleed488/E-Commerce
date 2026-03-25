import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="text-xl text-gray-500 mt-4">Page not found</p>
      <Link to="/" className="mt-6 bg-black text-white px-6 py-3 hover:bg-gray-800 transition">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;