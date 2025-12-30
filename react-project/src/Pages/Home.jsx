import React, { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Bookdisplay from './Bookdisplay';
import { filterCategoryAPI, getallbookAPI, searchBookAPI } from '../../Services/allAPI';


function Home() {
  const [disbook, setdisbook] = useState([]);
  const [searchKey, setSearchKey] = useState("");
  // const [selectcategory, setSelectcategory] = useState("choose a genre");

  // Load all books on page load
  const getbook = async () => {
    try {
      const result = await getallbookAPI();
      setdisbook(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getbook();
  }, []);

  // SEARCH FUNCTION
  const handleSearch = async (value) => {
    setSearchKey(value);

    if (value.trim() === "") {
      getbook();  // reset list
      return;
    }

    try {
      const response = await searchBookAPI(value);
      setdisbook(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.log(err);
    }
  };

  // CATEGORY FILTER
// const handleSelect = async (e) => {
//   const selected = e.target.value || "";
//   const category = selected.trim();

//   setSelectcategory(selected);

//   // If placeholder or empty -> reload full list
//   if (!category || /^choose/i.test(category)) {
//     getbook();
//     return;
//   }

//   try {
//     const result = await filterCategoryAPI(category);
//     setdisbook(Array.isArray(result.data) ? result.data : []);
//   } catch (err) {
//     console.log("filter error:", err);
//     setdisbook([]);
//   }
// };







  return (
    <>
      <Header />

      {/* Banner */}
      <div className="row ">
         <div className="col-lg-4">
          <img src="https://www.blog1.trymintly.com/wp-content/uploads/2023/08/jewelry.jpg"
            width="400" height="350" alt="" />
        </div> 

        <div className="col-lg-4">
          

          
          <div className="text-center mt-3">
           
            <h5 style={{ fontFamily: "Dancing Script" }}>The Zariya</h5>
          </div>
          <div className='text-center' style={{ paddingTop: "30px", fontFamily: 'Dancing Script' }}>


            <h2 style={{fontFamily:"Dancing Script"}}>New Realese This Week</h2>
            <p>Discover timeless elegance with our handcrafted jewellery, designed to add a touch of sparkle to every moment. From delicate everyday pieces to stunning statement designs, each creation blends premium quality with modern style</p>
            {/* <button className='btn text-primary'>Subscribe</button> */}
            {/* Search box */}
          <div style={{ maxWidth: "170px", margin: "auto", marginTop: "40px" }}>
            <input
              type="text"
              value={searchKey}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search here..."
              style={{
                width: "110%",
                padding: "12px",
                borderRadius: "20px",
                border: "1px solid #000000f4",
                textAlign: "center",
              }}
            />
          </div>





          </div>

        </div>

        <div className="col-lg-4">
          <img src="https://cafefcdn.com/thumb_w/640/203337114487263232/2022/8/28/photo-1-1661678611738978299325.jpeg"
            width="389" height="350" alt="" />
        </div>
      </div>

     


        <div className="mt-5">
          <h2 className="text-center" style={{ fontFamily: "Dancing Script" }}>
            Recommended Jewels
          </h2>

          <Row className='ms-5'>
  {disbook?.length > 0 ? (
    disbook.map((pro) => (
      <Col key={pro._id} lg={3} md={6} sm={12} className="my-2">
        <Bookdisplay disbook={pro} />
      </Col>
    ))
  ) : (
    <div className="text-center text-danger">No jewels Found</div>
  )}
</Row>
        </div>
      

      <Footer />
    </>
  );
}

export default Home;
