import { getUserById } from '@/app/lib/data';
import { Button } from '@heroui/react';
import Link from 'next/link';


const UserDetailsPage = async ({params}) => {
    const {user_id} = await params

    const user = await getUserById(user_id)
    console.log(user_id, user, 'params id in userDetailsPage')

    return (
        <div className='text-center space-y-4 my-10 border p-20'>
           <h2> Details page</h2>
           <p>user name: {user.name}</p>

           <Link href={'/users'} className='text-green-600 text-sm'><Button>back to users page</Button></Link>
        </div>
    );
};

export default UserDetailsPage;