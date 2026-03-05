import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

function Register() {

  return (
    <div className="flex justify-center items-center h-screen bg-gray-200">

      <div className="bg-white p-8 rounded shadow w-80">

        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

        <div className="flex items-center border mb-4 p-2 rounded">
          <FaUser className="mr-2"/>
          <input type="text" placeholder="Username" className="outline-none w-full"/>
        </div>

        <div className="flex items-center border mb-4 p-2 rounded">
          <FaEnvelope className="mr-2"/>
          <input type="email" placeholder="Email" className="outline-none w-full"/>
        </div>

        <div className="flex items-center border mb-4 p-2 rounded">
          <FaLock className="mr-2"/>
          <input type="password" placeholder="Password" className="outline-none w-full"/>
        </div>

        <button className="bg-green-500 text-white w-full py-2 rounded">
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;