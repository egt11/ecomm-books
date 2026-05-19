import { addOneAddress, checkDuplicateAddress, deleteOneAddress, deleteUserAddress, editOneAddress, getAllAddresses, getUserAddressLabel, getUserAllAddresses, getUserOneAddress } from "../models/addressModel.js"

export const addAddress = async (req, res) => {
    const userId = req.user.id
    const paramsId = Number(req.params.id)
    const { region, province, city, barangay, street, postal, label } = req.body

    if (userId !== paramsId) return res.status(400).json({ message: 'Wrong user.' })

    if (!region || !province || !city || !barangay || !street || !postal) return res.status(400).json({ message: 'All fields are required.' })

    try {
        const storedAddress = await getUserAddressLabel(userId, label || 'home')
        if (storedAddress) return res.status(409).json({ message: 'Label already exists.' })

        const newAddress = {
            userId,
            region,
            province,
            city,
            barangay,
            street,
            postal,
            label: label || 'home'
        }

        const result = await addOneAddress(newAddress)
        if (result < 1) return res.status(400).json({ message: 'Error adding address' })

        return res.status(201).json({ message: 'Address added successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const editAddress = async (req, res) => {
    const userId = req.user.id
    const paramsId = Number(req.params.id)
    const addressId = Number(req.params.addressId)
    const { region, province, city, barangay, street, postal, label} = req.body

    if (userId !== paramsId) return res.status(400).json({ message: 'Wrong user.' })

    if (!region || !province || !city || !barangay || !street || !postal) return res.status(400).json({ message: 'All fields are required.' })

    try {
        const storedAddress = await getUserOneAddress(userId, addressId)

        if (!storedAddress || storedAddress.id !== addressId) return res.status(400).json({ message: 'Wrong user address.' })

        const duplicateAddress = await checkDuplicateAddress(userId, label, addressId)
        if (duplicateAddress) return res.status(400).json({ message: 'Label already exists.' })

        const editedAddress = {
            userId,
            addressId,
            region,
            province,
            city,
            barangay,
            street,
            postal,
            label: label || storedAddress.label
        }

        const result = await editOneAddress(editedAddress)

        if (result < 1) return res.status(400).json({ message: 'Error editing address' })

        return res.status(201).json({ message: 'Address edited successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const deleteAddress = async (req, res) => {
    const userId = req.user.id
    const paramsId = Number(req.params.id)
    const addressId = Number(req.params.addressId)

    if (userId !== paramsId) return res.status(400).json({ message: 'Wrong user.' })

    try {
        const result = await deleteUserAddress(addressId, userId)
        if (result < 1) return res.status(400).json({ message: 'Error deleting address.' })

        return res.status(200).json({ message: 'Address deleted successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const getUserAddresses = async (req, res) => {
    const userId = req.user.id
    const paramsId = Number(req.params.id)

    if (userId !== paramsId) return res.status(400).json({ message: 'Wrong user.' })

    try {
        const addresses = await getUserAllAddresses(userId)

        return res.status(200).json({ addresses })
    } catch (error) {
        console.log(error)
    }
}

export const adminGetAllAddresses = async (req, res) => {
    try {
        const addresses = await getAllAddresses()

        return res.status(200).json({ addresses })
    } catch (error) {
        console.log(error)
    }
}

export const adminDeleteAddress = async (req, res) => {
    const addressId = req.params.id

    try {
        const result = await deleteOneAddress(addressId)

        if (result < 1) return res.status(400).json({ message: 'Error deleting address' })

        return res.status(200).json({ message: 'Address deleted successfully.' })
    } catch (error) {
        console.log(error)
    }
}