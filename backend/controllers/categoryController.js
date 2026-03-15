import { addOneCategory, checkDuplicateCategory, deleteOneCategory, editOneCategory, getAllCategories, getCategoryById, getOneCategoryByName } from "../models/categoryModel.js"

export const getCategories = async (req, res) => {
    try {
        const categories = await getAllCategories()

        return res.status(200).json({ categories })
    } catch (error) {
        console.log(error)
    }
}

export const getOneCategory = async (req, res) => {
    const categoryId = req.params.id

    try {
        const category = await getCategoryById(categoryId)

        if (!category) return res.status(404).json({ message: 'Category does not exist.' })

        return res.status(200).json({ category })
    } catch (error) {
        console.log(error)
    }
}

export const addCategory = async (req, res) => {
    const name = req.body?.name || ''
    const description = req.body?.description || null
    const parentId = req.body?.parentId || null

    if (!name) return res.status(400).json({ message: 'Category name is required.' })

    try {
        const duplicate = await getOneCategoryByName(name)
        if (duplicate) return res.status(409).json({ message: 'Category already exists.' })

        const newCategory = {
            name,
            description,
            parentId
        }

        const result = await addOneCategory(newCategory)
        if (!result) return res.status(400).json({ message: 'Error adding category.' })

        return res.status(201).json({ message: 'Category added successfully' })
    } catch (error) {

    }
}

export const deleteCategory = async (req, res) => {
    const categoryId = req.params.id

    try {
        const result = await deleteOneCategory(categoryId)

        if (result < 1) return res.status(400).json({ message: 'Error deleting category.' })

        return res.status(200).json({ message: 'Category deleted successfully.' })
    } catch (error) {
        console.log(error)
    }
}

export const editCategory = async (req, res) => {
    const categoryId = req.params.id
    const name = req.body?.name || ''
    const description = req.body?.description || null
    const parentId = req.body?.parentId || null

    if (!name) return res.status(400).json({ message: 'Category name is required.' })

    try {
        const duplicate = await checkDuplicateCategory(categoryId, name)
        if (duplicate) return res.status(409).json({ message: 'Category already exists.' })

        const editedCategory = {
            categoryId,
            name,
            description: description === null ? null : description,
            parentId: parentId === null ? null : parentId
        }

        const result = await editOneCategory(editedCategory)
        if (!result) return res.status(400).json({ message: 'Error updating category details.' })

        return res.status(200).json({ message: 'Category updated successfully.' })
    } catch (error) {
        console.log(error)
    }
}