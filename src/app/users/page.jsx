
import { getUsers } from '../lib/data';

import UserTable from "../components/UserTable";
import { deleteUser } from '../lib/actions';

const UsersPage = async() => {
    const users = await getUsers()
    // console.log(users)
    return (
        <div className='container mx-auto mt-10 space-y-5'>
            <h2>user Management : {users.length}</h2>

           <div>
              <UserTable users={users} deleteUserActions={deleteUser}></UserTable>
           </div>
        </div>
    );
};

export default UsersPage;