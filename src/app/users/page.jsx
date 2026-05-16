
import { getUsers } from '../lib/data';

import UserTable from "../components/UserTable";
import { createUserPost, deleteUser } from '../lib/actions';
import AddUserModal from '../components/AddUserModal';

const UsersPage = async() => {
    const users = await getUsers()
    // console.log(users)
    return (
        <div className='container mx-auto mt-10 space-y-5'>
            <div className='flex justify-between items-center'>
                <h2>user Management : {users.length}</h2>
                <AddUserModal createUserAction={createUserPost}></AddUserModal>
            </div>
           <div>
              <UserTable users={users} deleteUserActions={deleteUser}></UserTable>
           </div>
        </div>
    );
};

export default UsersPage;