import axios from "axios";

const apiReqRes = axios.create({
    baseURL: 'https://reqres.in/api',
    headers: {
        'x-api-key': 'reqres_af9d3088a2c24a02add7e11b3cbc8cdd'
      }
})

export default apiReqRes