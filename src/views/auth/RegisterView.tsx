import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { UserRegistrationForm } from '@/types/index';
import ErrorMessage from '@/components/ErrorMessage';
import { createAccount } from '@/api/AuthAPI';
import { toast } from 'react-toastify';
import { style } from '@/styles/constants';
import { useState } from 'react';

export default function RegisterView() {
    const [type, setType] = useState('password');
    const initialValues: UserRegistrationForm = {
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    };

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm<UserRegistrationForm>({ defaultValues: initialValues });

    const { mutate } = useMutation({
        mutationFn: createAccount,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: (data) => {
            toast.success(data);
            reset();
        },
    });

    const password = watch('password');

    const handleRegister = (formData: UserRegistrationForm) => mutate(formData);

    const handleToggle = () => {
        if (type === 'password') {
            setType('text');
        } else {
            setType('password');
        }
    };

    return (
        <>
            <h1 className={`${style.title} text-white`}>Create Account</h1>
            <p className='text-2xl font-light text-white mt-5'>
                Fill out the form to
                {''}
                <span className=' text-fuchsia-500 font-bold'>
                    {' '}
                    create your account
                </span>
            </p>

            <form
                onSubmit={handleSubmit(handleRegister)}
                className='space-y-8 p-10  bg-white mt-10'
                noValidate>
                <div className='flex flex-col gap-5'>
                    <label className='font-normal text-2xl' htmlFor='email'>
                        Email
                    </label>
                    <input
                        id='email'
                        type='email'
                        placeholder='Registry Email'
                        className='w-full p-3  border-gray-300 border'
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: 'Invalid email',
                            },
                        })}
                    />
                    {errors.email && (
                        <ErrorMessage>{errors.email.message}</ErrorMessage>
                    )}
                </div>

                <div className='flex flex-col gap-5'>
                    <label className='font-normal text-2xl'>Name</label>
                    <input
                        type='name'
                        placeholder='Name'
                        className='w-full p-3  border-gray-300 border'
                        {...register('name', {
                            required: 'User name is required',
                        })}
                    />
                    {errors.name && (
                        <ErrorMessage>{errors.name.message}</ErrorMessage>
                    )}
                </div>

                <div className='flex flex-col gap-5'>
                    <label className='font-normal text-2xl'>Password</label>

                    <input
                        type={type}
                        placeholder='Registry Password'
                        className='w-full p-3  border-gray-300 border'
                        {...register('password', {
                            required: 'Password is required',
                            minLength: {
                                value: 8,
                                message:
                                    'password must be at least 8 characters long',
                            },
                        })}
                    />
                    {errors.password && (
                        <ErrorMessage>{errors.password.message}</ErrorMessage>
                    )}
                </div>

                <div className='flex flex-col gap-5'>
                    <label className='font-normal text-2xl'>
                        Repeat Password
                    </label>

                    <input
                        id='password_confirmation'
                        type={type}
                        placeholder='Repeat Password'
                        className='w-full p-3  border-gray-300 border'
                        {...register('password_confirmation', {
                            required: 'Password is required',
                            validate: (value) =>
                                value === password || 'Passwords do not match',
                        })}
                    />

                    {errors.password_confirmation && (
                        <ErrorMessage>
                            {errors.password_confirmation.message}
                        </ErrorMessage>
                    )}
                </div>

                <span
                    className='flex justify-center cursor-pointer items-center'
                    onClick={handleToggle}>
                    {type === 'text' ? (
                        <>
                            Hide Passwords &nbsp;
                            <svg
                                xmlns='http://www.w3.org/2000/svg'
                                height='1rem'
                                viewBox='0 0 640 512'>
                                <path d='M38.8 5.1C28.4-3.1 13.3-1.2 5.1 9.2S-1.2 34.7 9.2 42.9l592 464c10.4 8.2 25.5 6.3 33.7-4.1s6.3-25.5-4.1-33.7L525.6 386.7c39.6-40.6 66.4-86.1 79.9-118.4c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C465.5 68.8 400.8 32 320 32c-68.2 0-125 26.3-169.3 60.8L38.8 5.1zM223.1 149.5C248.6 126.2 282.7 112 320 112c79.5 0 144 64.5 144 144c0 24.9-6.3 48.3-17.4 68.7L408 294.5c8.4-19.3 10.6-41.4 4.8-63.3c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3c0 10.2-2.4 19.8-6.6 28.3l-90.3-70.8zM373 389.9c-16.4 6.5-34.3 10.1-53 10.1c-79.5 0-144-64.5-144-144c0-6.9 .5-13.6 1.4-20.2L83.1 161.5C60.3 191.2 44 220.8 34.5 243.7c-3.3 7.9-3.3 16.7 0 24.6c14.9 35.7 46.2 87.7 93 131.1C174.5 443.2 239.2 480 320 480c47.8 0 89.9-12.9 126.2-32.5L373 389.9z' />
                            </svg>
                        </>
                    ) : (
                        <>
                            Show Passwords &nbsp;
                            <svg
                                xmlns='http://www.w3.org/2000/svg'
                                height='1rem'
                                viewBox='0 0 576 512'>
                                <path d='M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z' />
                            </svg>
                        </>
                    )}
                </span>

                <input
                    type='submit'
                    value='Registrarme'
                    className='bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer'
                />
            </form>

            <nav className='mt-10 flex flex-col space-y-4'>
                <Link
                    to={'/auth/login'}
                    className='text-center text-gray-300 font-normal'>
                    Already have an account? Sign in
                </Link>

                <Link
                    to={'/auth/forgot-password'}
                    className='text-center text-gray-300 font-normal'>
                    Forgot your password? Reset it
                </Link>
            </nav>
        </>
    );
}
