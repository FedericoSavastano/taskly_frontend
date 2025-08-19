import { Link, Outlet, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Logo from '@/components/Logo';
import NavMenu from '@/components/NavMenu';
import { useAuth } from '@/hooks/useAuth';

export default function AppLayout() {
    const { data, isError, isLoading } = useAuth();
    if (isLoading) return 'Loading...';
    if (isError) {
        return <Navigate to='/auth/login' />;
    }

    if (data)
        return (
            <>
                <header className='bg-violet-100 py-5'>
                    <div className='max-w-screen-2xl mx-auto flex flex-col lg:flex-row justify-between items-center'>
                        <div className='w-64 flex items-center justify-center'>
                            <Link to={'/'}>
                                <Logo maxHeight='2rem' />
                            </Link>
                        </div>
                        <div className='md:mr-[10vh]'>
                            <NavMenu name={data.name} />
                        </div>
                    </div>
                </header>

                <section className='max-w-screen-xl mx-auto mt-10 p-5  '>
                    <Outlet />
                </section>

                <footer className='py-5'>
                    <p className='text-center'>
                        Made with ✅ by{' '}
                        <Link
                            to='https://federicosavastano.vercel.app'
                            target='_blank'
                            rel='noopener noreferrer'
                            style={{ color: 'blue' }}>
                            Federico Savastano
                        </Link>
                    </p>
                </footer>

                <ToastContainer pauseOnHover={false} pauseOnFocusLoss={false} />
            </>
        );
}
