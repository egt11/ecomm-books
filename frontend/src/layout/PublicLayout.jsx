import { Outlet, Link } from 'react-router'
import { ShoppingCart } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Loading from '../components/Loading'

const PublicLayout = () => {
    const { loginInfo, loading, logout } = useAuth()



    if (loading) return <Loading />

    return (
        <div className='min-h-screen flex flex-col w-full bg-base-100'>
            {/* Navbar Section (Full Width) */}
            <header className="bg-base-100 shadow-sm sticky top-0 z-50">
                <div className="navbar container mx-auto px-4">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                                </svg>
                            </div>
                            <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/shop">Shop</Link></li>
                                {loginInfo.role === undefined ? (
                                    <>
                                        <li><Link to="/login">Login</Link></li>
                                        <li><Link to="/register">Register</Link></li>
                                    </>
                                ) : (
                                    <li>
                                        <span className="font-bold">Account</span>
                                        <ul className="p-2">
                                            {loginInfo.role === 'admin' && <li><Link to="/dashboard">Dashboard</Link></li>}
                                            <li><button onClick={logout}>Logout</button></li>
                                        </ul>
                                    </li>
                                )}
                            </ul>
                        </div>
                        <Link to="/" className="btn btn-ghost text-xl font-bold text-blue-600">ReadMe</Link>
                    </div>

                    <div className={`${loginInfo.role === undefined ? 'navbar-end' : 'navbar-center'} hidden lg:flex`}>
                        <ul className="menu menu-horizontal px-1 gap-2">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/shop">Shop</Link></li>
                            {loginInfo.role === undefined ? (
                                <>
                                    <li><Link to="/login">Login</Link></li>
                                    <li><Link to="/register">Register</Link></li>
                                </>
                            ) : (
                                <li>
                                    <details>
                                        <summary>Profile</summary>
                                        <ul className="p-2 bg-base-100 w-40 shadow-lg border border-gray-100">
                                            {loginInfo.role === 'admin' && <li><Link to="/dashboard">Dashboard</Link></li>}
                                            <li><button onClick={logout}>Logout</button></li>
                                        </ul>
                                    </details>
                                </li>
                            )}
                        </ul>
                    </div>

                    {loginInfo.role !== undefined &&
                        <div className="navbar-end">
                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                                    <div className="indicator">
                                        <ShoppingCart size={22} />
                                        <span className="badge badge-sm badge-primary indicator-item">8</span>
                                    </div>
                                </div>
                                <div tabIndex={0} className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-64 shadow-xl border border-gray-100">
                                    <div className="card-body">
                                        <span className="text-lg font-bold">8 Items</span>
                                        <span className="text-blue-600 font-medium">Subtotal: $999</span>
                                        <div className="card-actions">
                                            <Link to="/cart" className='btn btn-primary btn-block btn-sm'>View cart</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>}
                </div>
            </header>

            {/* Main Content (Full Width) */}
            <main className='flex-1'>
                <Outlet />
            </main>
        </div>
    )
}

export default PublicLayout;