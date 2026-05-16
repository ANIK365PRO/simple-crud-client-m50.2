import { revalidatePath } from "next/cache"


// for create user 
export const createUserPost = async (formData) => {
    'use server'

    const newUser = Object.fromEntries(formData.entries())

    const res = await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: {
            'content-type' : 'application/json'
        },
        body: JSON.stringify(newUser)
    })
    const data = await res.json()
    
    console.log('data after post , ', data)


    //TODO: revalidate cache
    if(data. insertedId){
        revalidatePath('/users')
    }

    return data
}



// for delete
export const deleteUser = async (userId) =>{
    'use server'
    const res = await fetch(`http://localhost:5000/users/${userId}`, {
        method: 'DELETE'
    })
    const data = await res.json()

    console.log('after delete', data)

    //TODO: revalidate cache
    if(data.deletedCount > 0){
        revalidatePath('/users')
    }

    return data
}