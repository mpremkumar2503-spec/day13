import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

function Login() {

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard/home");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-200">

      <div className="bg-white p-8 rounded shadow w-80">

        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <div className="flex items-center border mb-4 p-2 rounded">
          <FaUser className="mr-2"/>
          <input type="text" placeholder="Username" className="outline-none w-full"/>
        </div>

        <div className="flex items-center border mb-4 p-2 rounded">
          <FaLock className="mr-2"/>
          <input type="password" placeholder="Password" className="outline-none w-full"/>
        </div>

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full py-2 rounded"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;