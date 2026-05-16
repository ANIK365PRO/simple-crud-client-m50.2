export const getUsers = async() => {
    const res = await fetch('http://localhost:5000/users')
    const data = await res.json()
    console.log(data, 'data')
    return data
}

export const getUserById = async (user_id) => {
    console.log(user_id)
     const res = await fetch(`http://localhost:5000/users/${user_id}`)
     const data = await res.json()
     console.log(data)
     return data 

}