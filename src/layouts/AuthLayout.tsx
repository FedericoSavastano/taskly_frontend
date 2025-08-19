import Logo from '@/components/Logo';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

export default function AuthLayout() {
    return (
        <>
            <div className='bg-gray-800 min-h-screen'>
                <div className='lg:py-20 mx-auto md:w-[450px] md:py-5  p-10'>
                    <div className='flex justify-center'>
                        <Logo maxHeight='3rem' />
                    </div>
                    <div className='mt-10'>
                        <Outlet />
                    </div>
                </div>
            </div>
            <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
        </>
    );
}
