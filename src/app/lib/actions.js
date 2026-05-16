import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"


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


// for update user
export const updateUser = async (user_id, formData) =>{
    'use server'

    const updatedUserInfo = Object.fromEntries(formData.entries())

    const res = await fetch(`http://localhost:5000/users/${user_id}`, {
        method: 'PATCH',
        headers: {
            'content-type' : 'application/json'
        },
        body: JSON.stringify(updatedUserInfo)
    })
    const data = await res.json()

     console.log('user data update , ', data)

     if(data.modifiedCount > 0){
        revalidatePath('/users')
        redirect('/users')
     }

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