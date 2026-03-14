import { deleteOneOrder, getAllOrders, getOneUserOrder, getAllUserOrders, updateOneOrderStatus } from "../models/orderModel.js"


export const getOrders = async (req, res) => {
    try {
        const orders = await getAllOrders()

        return res.status(200).json({ orders })
    } catch (error) {
        console.log(error)
    }
}

export const updateOrderStatus = async (req, res) => {
    const orderId = req.params.id
    const { userId, status } = req.body

    try {
        const result = await updateOneOrderStatus(userId, status, orderId)

        if (result < 1) return res.status(400).json({ message: 'Error updating order status.' })

        return res.status(200).json({ message: 'Order status updated successfully.' })

    } catch (error) {
        console.log(error)
    }
}

export const deleteOrder = async (req, res) => {
    const orderId = Number(req.params.id)

    try {
        const result = await deleteOneOrder(orderId)

        if (result < 1) return res.status(400).json({ message: 'Error deleting order.' })

        return res.status(200).json({ message: 'Order deleted successfully.' })
    } catch (error) {
        console.log(error)
    }
}