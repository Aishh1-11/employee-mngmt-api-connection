import axios from "axios"
const BASE_URL = "http://127.0.0.1:8000/employee/"

export async function get_all_employeesApi(){

    return await axios.get(BASE_URL)

}


export async function add_employeeApi(data){
    return await axios.post(BASE_URL,data)
}


export async function get_one_employeeApi(id){
    return await axios.get(BASE_URL+`${id}/`)
}

export async function update_employeeApi(id,data){

    return await axios.post(BASE_URL+`${id}/`,data)
}


export async function delete_employeeApi(id){
    return await axios.delete(BASE_URL+`${id}/`)
}