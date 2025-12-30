import commonAPI from "./commonAPI";
import SERVER_URL from "./serverurl";



//register API

export const registerAPI = async (reqBody) => {
  return await commonAPI('POST', `${SERVER_URL}/register`, reqBody)
}

//login API
export const loginAPI = async (reqBody) => {
  return await commonAPI('POST', `${SERVER_URL}/login`, reqBody)
}

//add-project
export const addprojectAPI = async (reqBody, reqHeader) => {
  return await commonAPI('POST', `${SERVER_URL}/add-book`, reqBody, reqHeader)

}

//view all book

export const getallbookAPI = async () => {
  return await commonAPI('GET', `${SERVER_URL}/getall-books`, {})
}

//edit book

// export const ediProjectAPI=async (pid,reqBody,reqHeader)=>{
//    return await commonAPI('PUT',`${SERVER_URL}/edit-book/${pid}`,reqBody,reqHeader)
// }

export const ediProjectAPI = async (pid, reqBody, reqHeader) => {
  return await commonAPI("PUT", `${SERVER_URL}/edit-book/${pid}`, reqBody, reqHeader);
};

//delete book

export const deleteprojectAPI = async (id, reqHeader) => {
  return await commonAPI("DELETE", `${SERVER_URL}/deletebook/${id}`, {}, reqHeader)
}

// export const getSingleBookAPI = async (id, reqHeader) => {
//   return await commonAPI("GET", `${SERVER_URL}/get-book/${id}`, "", reqHeader);
// };

//order
export const orderAPI = async (id, reqBody) => {
  return await commonAPI(
    "POST",
    `${SERVER_URL}/order/${id}`,
    reqBody
  );
};



export const getOrdersAPI = async (id) => {
  return await commonAPI("GET", `${SERVER_URL}/order/${id}`);
};

export const getSingleBookAPI = async (id) => {
  return await fetch(`${SERVER_URL}/single-book/${id}`);
};

export const searchBookAPI = async (name) => {
  return await commonAPI("GET", `${SERVER_URL}/search-book?name=${name}`, "");
};


export const filterCategoryAPI = async (category) => {
  return await commonAPI(
    "GET",
    `${SERVER_URL}/filter-category?category=${category}`
  );
};














