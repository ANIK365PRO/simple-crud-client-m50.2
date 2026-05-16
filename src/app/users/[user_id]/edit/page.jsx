
import { updateUser } from '@/app/lib/actions';
import { getUserById } from '@/app/lib/data';
import { Button, Input, Label, TextField } from '@heroui/react';


const UserEditPage = async({params}) => {

    const {user_id} = await params

    const user = await getUserById(user_id)
    console.log(user_id, user)



    const updateUserWrapper = updateUser.bind(null, user_id) 

    return (
        <div>
            <h2>Edit User: </h2>


            <div className='w-1/2 mx-auto'>
                    <form action={updateUserWrapper} className="flex flex-col gap-4">
    

                      <TextField className="w-full" name="name" type="text" defaultValue={user?.name}>
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                      </TextField>
    
                      <TextField className="w-full" name="email" type="email" defaultValue={user?.email}>
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                      </TextField>
    
                      <TextField className="w-full" name="role" defaultValue={user?.role}>
                        <Label>Role</Label>
                        <Input placeholder="Enter user role" />
                      </TextField>
    
                      
                      <div>
                            <Button slot="close" variant="secondary">
                                Cancel
                            </Button>

                            <Button type='submit' slot="close">
                                Edit User
                            </Button>
                         
                      </div>
                       
                           
                    </form>            
            </div>
        </div>
    );
};

export default UserEditPage;