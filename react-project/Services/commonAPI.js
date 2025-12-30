import axios from "axios"

const commonAPI = async (httpMethod, url, reqbody, reqHeader) => {
  try {
    const config = {
      method: httpMethod,
      url,
      data: reqbody,
      headers: reqHeader || {}, // don't override content-type, let caller decide
    }

    const response = await axios(config)
    return response
  } catch (err) {
    // Axios error structure
    if (err.response) {
      // Server responded with status code not in 2xx
      return err.response
    } else if (err.request) {
      // Request was made but no response
      return { status: 500, data: "No response from server" }
    } else {
      // Something else caused error
      return { status: 500, data: err.message }
    }
  }
}

export default commonAPI
