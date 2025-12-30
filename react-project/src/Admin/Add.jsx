import React, { useContext, useEffect, useState } from 'react'
import '../Admin/Add.css'
import { Form } from 'react-bootstrap'
import Sidebar from './Sidebar'
import { toast } from 'react-toastify'
import { addprojectAPI } from '../../Services/allAPI'
import { addbookResponseContext } from '../context/ContextAPI'
import { useNavigate } from 'react-router-dom'






function Add() {
  const navigate = useNavigate()


  //state for store data
  const [bookdetails, setbookdetails] = useState({ title: "", discription: "", category: "", trending: "", coverImage: "", oldprice: "", newprice: "", })
  console.log(bookdetails);
  const [imgfilestatus, setimgfilestatus] = useState(false)

  const [preview, setpreview] = useState("https://img.pikbest.com/element_our/20230301/bg/0d90815f86703.png!bw700")

  //trending check
  const handlecheck = (e) => {
    const { name, value, type, checked } = e.target;

    // special handling for checkbox
    setbookdetails({
      ...bookdetails,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  //filter dropdown
  const categories = ["light weight", "heavy", "Romance"];
  const handlefilter = (e) => {
    const { name, value, type, checked } = e.target;
    setbookdetails({
      ...bookdetails,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const { setaddresponse } = useContext(addbookResponseContext)


  useEffect(() => {
    if (bookdetails.coverImage.type == "image/png" || bookdetails.coverImage.type == "image/jpg" || bookdetails.coverImage.type == "image/jpeg") {
      setimgfilestatus(true)
      setpreview(URL.createObjectURL(bookdetails.coverImage))
    }
    else {
      setpreview("https://tse4.mm.bing.net/th/id/OIP.Os-hmTgyTaEB1wpyWJ64PwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3")
      setimgfilestatus(false)
      setbookdetails({ ...bookdetails, coverImage: "" })
    }

  }, [bookdetails.coverImage])


  const handleupload = async () => {
    const { title, discription, category, trending, coverImage, oldprice, newprice
    } = bookdetails
    if (title && discription && category && trending && coverImage && oldprice && newprice) {

      //reqBody
      const reqBody = new FormData()
      reqBody.append("title", title)
      reqBody.append("discription", discription)
      reqBody.append("category", category)
      reqBody.append("trending", trending)
      reqBody.append("coverImage", coverImage)
      reqBody.append("oldprice", oldprice)
      reqBody.append("newprice", newprice)

      //reqHeader
      const token = sessionStorage.getItem("token")
      if (token) {
        const reqHeader = {
          "content-type": "multipart/form-data",
          // "authorization":`Bearer ${token}`
        }
        //api call
        try {
          const result = await addprojectAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Book added successfully")
            setaddresponse(result)
            navigate('/AdminDashboard')
          }
          else {
            if (result.status == 401) {
              toast.error("Book already added")
            }
          }


        }
        catch (err) {
          console.log(err);

        }



      }
    }
    else {
      toast.warning("Enter the Field Completly")
    }
  }

  return (
    <>
      <div className='row'>
        <div className='col-lg-3'>
          <Sidebar />

        </div>
        <div className='col-lg-9'>
          <div className='  bg-primary' style={{ width: "500px", marginLeft: "100px" }} >
            <div className="order-container">
              <h2 className="order-title text-light">🧾 Add jewels</h2>

              <div className='row'>
                <div className='col-lg-4'>
                  <label>
                    <img src={preview} alt="" className='img-fluid' />
                    <input onChange={(e) => setbookdetails({ ...bookdetails, coverImage: e.target.files[0] })} type="file" style={{ display: 'none' }} />

                  </label>
                  {!imgfilestatus && <p className='text-light ms-3'>*upload image (jpg/jpeg/png) files only</p>
                  }


                </div>
                <div className='col-lg-8'>
                  <div className="form-group">
                    <label className='text-light'>Title</label>
                    <input onChange={(e) => setbookdetails({ ...bookdetails, title: e.target.value })} type="text" placeholder="name" />
                  </div>

                  <div className="form-group">
                    <label className='text-light'>Description</label>
                    <input onChange={(e) => setbookdetails({ ...bookdetails, discription: e.target.value })} type="text" placeholder="Description" />
                  </div>
                  <div>

                    <select
                      name="category"
                      value={bookdetails.category}
                      onChange={handlefilter}
                    >
                      <option value="" >Choose category</option>
                      {categories.map((cat, index) => (
                        <option key={index} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>


                    <p className='text-light'>Selected: {bookdetails.category}</p>
                  </div>

                  <div className="form-group mt-4">
                    <Form.Check
                      type="checkbox"
                      name="trending"
                      label="Trending"
                      checked={bookdetails.trending}
                      onChange={handlecheck}
                    />
                  </div>

                </div>

              </div>





              <div className="form-group">
                <label className='text-light'>Old Price</label>
                <input onChange={(e) => setbookdetails({ ...bookdetails, oldprice: e.target.value })} type="number" placeholder="Enter your old price " />
              </div>

              <div className="form-group">
                <label className='text-light'>New Price</label>
                <input onChange={(e) => setbookdetails({ ...bookdetails, newprice: e.target.value })} type="number" placeholder="Enter your New  price " />
              </div>



              <button className="confirm-btn bg-light text-primary" onClick={handleupload}>Add jewels</button>
            </div>
          </div>

        </div>

      </div>

    </>
  )
}

export default Add