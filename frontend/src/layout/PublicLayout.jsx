import { Outlet, Link } from 'react-router'
import { ShoppingCart, Underline } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

const PublicLayout = () => {
    const [isVisible, setIsVisible] = useState(false)
    const { loginInfo, loading, logout } = useAuth()

    if (loading) return <div>loading</div>

    return (
        <div className='min-h-dvh flex flex-col items-center'>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/shop">Shop</Link></li>
                            {loginInfo.role === undefined
                                ? (
                                    <>
                                        <li><Link to="/login">Login</Link></li>
                                        <li><Link to="/register">Register</Link></li>
                                    </>
                                )

                                : (
                                    <li>
                                        <a>Profile</a>
                                        <ul className="p-2">
                                            <li><a>Submenu 1</a></li>
                                            {loginInfo.role === 'admin' && (
                                                <li><Link to="/dashboard">Dashboard</Link></li>
                                            )}
                                            <li><button onClick={logout}>Logout</button></li>
                                        </ul>
                                    </li>
                                )}
                        </ul>
                    </div>
                    <Link to="/" className="btn btn-ghost text-xl">ReadMe</Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/shop">Shop</Link></li>
                        {loginInfo.role === undefined
                            ? (
                                <>
                                    <li><Link to="/login">Login</Link></li>
                                    <li><Link to="/register">Register</Link></li>
                                </>
                            )

                            : (
                                <li>
                                    <details>
                                        <summary>Profile</summary>
                                        <ul className="p-2 bg-base-100 w-40 z-1">
                                            <li><a>Submenu 1</a></li>
                                            {loginInfo.role === 'admin' && (
                                                <li><Link to="/dashboard">Dashboard</Link></li>
                                            )}
                                            <li><button onClick={logout}>Logout</button></li>
                                        </ul>
                                    </details>
                                </li>
                            )}
                    </ul>
                </div>
                <div className="navbar-end">
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <ShoppingCart size={25} />
                                {/* <span className="badge badge-sm indicator-item">8</span> */}
                            </div>
                        </div>
                        <div
                            tabIndex={0}
                            className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
                            <div className="card-body">
                                <span className="text-lg font-bold">8 Items</span>
                                <span className="text-info">Subtotal: $999</span>
                                <div className="card-actions">
                                    <button className="btn btn-primary btn-block">View cart</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <main className='flex-1 flex items-center'>
                <Outlet />
            </main>
        </div>
    )
}

export default PublicLayout