import React from 'react';
import 'boxicons/css/boxicons.min.css';
import { useNavigate } from 'react-router-dom';


const LoginForm = () => {
  const navigate = useNavigate();

    const handleClick = () => {
        navigate('/Adminpage');
        setIsOpen(false);
      };
    
  return (
    <div className="flex justify-center items-center min-h-screen bg-[url('../assets/images/grand.jpg')] bg-cover bg-center">
      <div className="w-[90%] max-w-[350px] bg-transparent border-2 border-white/20 backdrop-blur-[20px] shadow-md text-white rounded-xl px-10 py-7">
        <form action="">
          <h1 className="text-2xl text-center mb-6">Login</h1>

          <div className="relative w-full h-[50px] my-[30px]">
            <input
              type="text"
              placeholder="Username"
              required
              className="w-full h-full bg-transparent text-white px-5 pr-12 outline-none border-b border-gray-300 focus:outline-none focus:border-gray-200 py-2 w-full placeholder:text-gray-400 text-gray-700"
            />
            <i className='bx bxs-user absolute right-5 top-1/2 transform -translate-y-1/2 text-xl'></i>
          </div>

          <div className="relative w-full h-[50px] my-[30px]">
            <input
              type="password"
              placeholder="Password"
              required
              className="w-full h-full bg-transparent text-white px-5 pr-12 outline-none border-b border-gray-300 focus:outline-none focus:border-gray-200 py-2 w-full placeholder:text-gray-400 text-gray-700"
            />
            <i className='bx bxs-lock-alt absolute right-5 top-1/2 transform -translate-y-1/2 text-xl'></i>
          </div>

          <div className="flex justify-between text-[14.5px] mb-4">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2 accent-white" />
              Remember me
            </label>
            <a href="#" className="text-white hover:underline">Forgot password</a>
          </div>

          <button
            type="submit" onClick={handleClick}
            className="w-full h-[45px] bg-white border-none rounded-full text-[#333] font-semibold shadow-md hover:opacity-90 transition hover:bg-[#f0f0f0] hover:shadow-lg hover:text-black"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
