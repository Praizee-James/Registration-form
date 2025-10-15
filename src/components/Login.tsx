import { useState } from 'react'

const Login = () => {
    
    const[isLoginMode, setIsLoginMode] = useState(true)
  return (
    <div className='w-[380px] bg-white p-8 rounded-2xl lg'>
      {/* header tile */}
      <div className='flex justify-content mb-4 '>
        <h2 className='text-3xl font-semibold text-center'>{isLoginMode ? 'Login' : 'Sign Up'}</h2>
      </div>
      {/* Tab controls */}
      <div className='relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden'>
        <button onClick={() => setIsLoginMode(true)} className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? 'text-white' : 'text-black'}`}>Login</button>
        <button onClick={() => setIsLoginMode(false)} className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? 'text-white' : 'text-black'}`}>Sign Up</button>
        <div className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-blue-700 via-cyan-600 to-cyan-200 ${isLoginMode ? 'left-0' : 'left-1/2'}`}></div>
      </div>
      {/* form-section */}
      <form className='space-y-4'>
        {!isLoginMode && (
            <input type="text" placeholder='Name' required className='w-full p-3 border-b-2 border-gray-300  focus:border-cyan-500 outline-none placeholder-gray-400'/>
        ) }
        {/* SHared input field */}
        <input type="email" placeholder='email address' required className="w-full p-3 border-b-2 border-gray-300 focus:border-cyan-500 outline-none placeholder-gray-400"/>
        <input type="password" placeholder='password' required className='w-full p-3 border-b-2 border-gray-300  focus:border-cyan-500 outline-none placeholder-gray-400'/>

        {/* Signup field */}
    {!isLoginMode && (
        <input type="password" placeholder='confirm password' required className='w-full p-3 border-b-2 border-gray-300  focus:border-cyan-500 outline-none placeholder-gray-400'/>
    )}
    {/* forget password for login */}
      {isLoginMode &&(
        <div className='text-right'>
            <p className='text-cyan-600 hover:underline'>Forgot password</p>
        </div>
      )}
      {/* shared button */}
      <button className='w-full p-3 from-blue-700 via-cyan-600 to-cyan-200 text-white rounded-full text-lg font-medium hover:opacity-90 transition '>
        {isLoginMode ? 'Login' : 'SignUp'}
      </button>
      {/* Switchlink */}
      <p className='text-center text-gray-600'>{isLoginMode?"Don't have an account?" : "Already have an account?"}
        <a href="a" onClick={(e) => {e.preventDefault(); setIsLoginMode(!isLoginMode)}} className='text-cyan-600 hover:underline'>
            {isLoginMode ? "SignUp" : "Login"}
        </a>
      </p>
      </form>
    </div>
  )
}

export default Login;