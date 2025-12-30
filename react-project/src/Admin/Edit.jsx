

import React, { useContext, useEffect, useState } from "react";
import { Button, Table } from "react-bootstrap";
import { addbookResponseContext, editResponseContext } from "../context/ContextAPI";
import { getallbookAPI, deleteprojectAPI } from "../../Services/allAPI";

function Edit() {
  const { addresponse } = useContext(addbookResponseContext);
  const { editResponse } = useContext(editResponseContext);

  const [disbooks, setDisbooks] = useState([]);

 
  const getAllBooks = async () => {
    try {
      const result = await getallbookAPI();
      if (result.status === 200) setDisbooks(result.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Delete book
  const deleteproject = async (id) => {
    const token = sessionStorage.getItem("token");
    if (!token) return alert("You are not authorized");

    try {
      const result = await deleteprojectAPI(id, {
        Authorization: `Bearer ${token}`,
      });
      if (result.status === 200) getAllBooks();
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Update table reactively
  useEffect(() => {
    getAllBooks();
  }, [addresponse]);

useEffect(() => {
  if (editResponse) {
    setDisbooks(prev => prev.map(b => (b._id === editResponse._id ? editResponse : b)));
  }
}, [editResponse]);

  return (
    <div className="row">
      <div className="col-lg-12">
        <h3 className="text-center text-primary mt-3">All jewels</h3>
        <Table striped bordered hover className="text-center mt-3">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
             
              <th>Price</th>
              
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {disbooks.length > 0 ? (
              disbooks.map((book, index) => (
                <tr key={book._id}>
                  <td>{index + 1}</td>
                  <td>{book.title}</td>
                  
                  <td>{book.newprice}</td>
                 
                  <td>
                    <Button
                      variant="primary"
                      onClick={() => deleteproject(book._id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No jewels Available</td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

export default Edit;
