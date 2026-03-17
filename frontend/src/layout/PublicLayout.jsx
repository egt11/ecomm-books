import React from 'react'
import { Outlet, Link } from 'react-router'

const PublicLayout = () => {
    return (
        <div>
            <header>
                <div className='container mx-auto flex justify-between items-center'>
                    <Link to="/">
                        ReadMe
                    </Link>

                    <nav className='flex items-center gap-4'>
                        <Link to="/">
                            Home
                        </Link>
                        <Link to="/shop">
                            Shop
                        </Link>
                        <Link to="/login">
                            Login
                        </Link>
                        <Link to="/register">
                            Register
                        </Link>
                    </nav>
                </div>
            </header>
            
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default PublicLayout