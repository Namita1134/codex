import React, { useState } from 'react'
import Header from '../Components/Header'
import "./auth.css"
import { loginAPI, registerAPI } from '../../Services/allAPI';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';






function Auth({ insideRegister }) {
  const [userData, setuserData] = useState({ name: "", email: "", password: "" })
  console.log(userData);
  const [logedin, setlogedin] = useState(false)

  const navigate = useNavigate()
  //for register
  const handleRegister = async () => {
    const { name, email, password } = userData

    if (name && email && password) {
      try {
        const result = await registerAPI(userData)
        console.log(result);
        if (result.status == 200) {
          toast.success(`welcome ${result.data.name}...please login to explore Bookrow`)
          navigate('/login')
          setuserData({ name: "", email: "", password: "" })
        }
        else {
          if (result.status == 406) {
            toast.error(result.response.data)
            setuserData({ name: "", email: "", password: "" })

          }
        }


      }
      catch (err) {
        console.log(err);

      }
    }
    else {
      toast.warning("fill the form completely")
    }

  }
  //for login
  // const handlelogin = async () => {
  //   if (userData.email && userData.password) {
  //     //api call
  //     try {

  //       const result = await loginAPI(userData)
  //       console.log(result);
  //       if (result.status == 200) {
  //         sessionStorage.setItem("user", JSON.stringify(result.data.user))
  //         const userInfo = JSON.parse(sessionStorage.getItem('user'))
  //         console.log(userInfo.userType);
  //         sessionStorage.setItem("token", result.data.token)
  //         if (userInfo.userType == 'admin') {
  //           navigate('/AdminDashboard')
  //         }
  //         else if (userInfo.userType == 'User') {
  //           navigate('/home')
  //         }
  //         setuserData({ name: "", email: "", password: "" })

  //       }
  //       else {
  //         if (result.status == 404) {
  //           toast.error(result.response.data)
  //           setuserData({ name: "", email: "", password: "" })
  //         }
  //       }


  //     }
  //     catch (err) {
  //       console.log(err);

  //     }
  //   }
  //   else {
  //     toast.warning("Enter Email and Password ")
  //   }


  // }
  const handlelogin = async () => {
  if (userData.email && userData.password) {
    try {
      const result = await loginAPI(userData);
      console.log(result);

      if (result.status == 200) {

        // save user to session
        sessionStorage.setItem("user", JSON.stringify(result.data.user));

        const userInfo = result.data.user;

        // MOST IMPORTANT: save email for My Orders filter
        localStorage.setItem("loggedInUserEmail", userInfo.email);

        // save token
        sessionStorage.setItem("token", result.data.token);

        // redirect based on user type
        if (userInfo.userType === "admin") {
          navigate("/AdminDashboard");
        } else if (userInfo.userType === "User") {
          navigate("/home");
        }

        // reset form
        setuserData({ name: "", email: "", password: "" });

      } else {
        if (result.status == 404) {
          toast.error(result.response.data);
          setuserData({ name: "", email: "", password: "" });
        }
      }

    } catch (err) {
      console.log(err);
    }

  } else {
    toast.warning("Enter Email and Password");
  }
};


  return (
    <>

      <div className="auth-container">
        <div className="auth-box">
          <h2 style={{ fontFamily: "Courgette" }} className='text-primary'><img src="" alt="" width={'30px'} style={{ fontFamily: "Indie Flower" }} />The Zariya</h2>
          <p>Sign {insideRegister ? 'Up' : 'In'} To Your Account</p>



          {
            insideRegister &&
            <div className='mb-2 '>
              <input onChange={(e) => setuserData({ ...userData, name: e.target.value })} value={userData.name} type="text" placeholder='UserName' className='form-control' />
            </div>}

          <div className='mb-2 '>
            <input onChange={(e) => setuserData({ ...userData, email: e.target.value })} value={userData.email} type="text" placeholder='Email Address' className='form-control' />
          </div>
          <div className='mb-2 '>
            <input onChange={(e) => setuserData({ ...userData, password: e.target.value })} value={userData.password} type="text" placeholder='Password' className='form-control' />
          </div>


          <div className='me-5'>
            {

              insideRegister ?
                <button onClick={handleRegister} className='btn w-100 text-light bg-primary ms-4'>Sign Up</button> :
                <button className='btn w-100 text-light ms-4  bg-primary' onClick={handlelogin}>Sign In{logedin && <Spinner animation="border" variant="dark" />}</button>
            }
          </div>
          {
            insideRegister ?
              <p className='mt-2 '>Already have an account? <Link to={'/login'} className=' text-primary'> Login</Link></p> :
              <p className='mt-2'>Don't  have an account? <Link to={'/register'} className=' text-primary'>Register</Link></p>}

        </div>
      </div>
    </>
  )
}

export default Auth