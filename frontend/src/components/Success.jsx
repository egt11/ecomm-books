import React from 'react'

const Success = ({ message }) => {
    return (
        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg animate-in fade-in">
            <p className="text-sm text-emerald-700 font-medium">{message}</p>
        </div>
    )
}

export default Success