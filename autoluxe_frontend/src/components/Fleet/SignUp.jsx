
import React, { useState } from 'react';
import '../../index.css';
import NavBar from '../navbar';
import Footer from '../Footer';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';


function FleetSignUp() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });
    const registerUser = useAuthStore(
        (state) => state.registerUser
    );
    const loading = useAuthStore((state) => state.registerLoading);
    const error = useAuthStore((state) => state.registerError);
    const success = useAuthStore((state) => state.registerSuccess);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const userData = {
            username: formData.username.trim(),
            email: formData.email.trim(),
            password: formData.password,
        };
        if (!userData.username) {
            return;
        }

        try {
            await registerUser(userData);
            setTimeout(() => {
                navigate('/fleet-login');
            }, 1000);
        } catch (error) {
            // Already handled
        }
    }

    return (
        <div>
            <NavBar />
            <div className="flex flex-row justify-center items-center p-5 gap-5">
                <div className="w-120">
                    <img
                        className="w-full h-150 rounded-xl"
                        src="/images/cars/regdark.jpg"
                        alt="AutoLUXE fleet registration"
                    />
                </div>

                <div className="flex flex-col gap-5 w-120 p-20 h-150 justify-center">
                    <h1 className="text-2xl font-bold">
                        Sign up for AutoLUXE Fleet
                    </h1>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="username">
                            Username*
                        </label>
                        <input
                            className="border-1 w-70 block mb-4 p-2 rounded-md"
                            type="text"
                            id="username"
                            name="username"
                            autoComplete="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="email">
                            Email*
                        </label>
                        <input
                            className="border-1 w-70 block mb-4 p-2 rounded-md"
                            type="email"
                            id="email"
                            name="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <label htmlFor="password">
                            Password*
                        </label>
                        <input
                            className="border-1 w-70 block mb-4 p-2 rounded-md"
                            type="password"
                            id="password"
                            name="password"
                            autoComplete="new-password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        {error && (
                            <p role="alert" className="text-red-600 mb-3">
                                {error}
                            </p>
                        )}
                        {success && (
                            <p role="status" className="text-green-600 mb-3">
                                {success}
                            </p>
                        )}
                        <button
                            className="w-70 bg-black text-white p-3 rounded-3xl mt-2"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Creating account...' : 'Register'}
                        </button>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default FleetSignUp;