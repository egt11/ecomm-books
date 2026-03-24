import React from 'react'

const ConfirmModal = ({ onClose, OnConfirm }) => {
    return (
        <div>
            <div>
                <p>Are you sure you want to delete?</p>
                <div>
                    <button onClick={onClose}>Cancel</button>
                    <button onClick={OnConfirm}>Confirm</button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmModal