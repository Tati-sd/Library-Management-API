const Member = require('../models/Member');

// Add a new member
const addMember = async (req, res) => {
    try {
        const member = await Member.create(req.body);

        res.status(201).json({
            message: 'Member added successfully',
            member
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'A member with this email already exists'
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
};

// Get all members
const getMembers = async (req, res) => {
    try {
        const members = await Member.find();
        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve members'
        });
    }
};

// Get one member
const getMemberById = async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);

        if (!member) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json(member);
    } catch (error) {
        const status = error.name === 'CastError' ? 400 : 500;

        res.status(status).json({
            message: status === 400 ? 'Invalid member ID' : 'Failed to retrieve member'
        });
    }
};

// Update a member
const updateMember = async (req, res) => {
    try {
        const member = await Member.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!member) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json({
            message: 'Member updated successfully',
            member
        });
    } catch (error) {
        const status = error.code === 11000 ||
            error.name === 'ValidationError' ||
            error.name === 'CastError' ? 400 : 500;

        res.status(status).json({
            message: error.code === 11000
                ? 'This email already exists'
                : error.message
        });
    }
};

// Delete a member
const deleteMember = async (req, res) => {
    try {
        const member = await Member.findByIdAndDelete(req.params.id);

        if (!member) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json({
            message: 'Member deleted successfully'
        });
    } catch (error) {
        const status = error.name === 'CastError' ? 400 : 500;

        res.status(status).json({
            message: 'Failed to delete member'
        });
    }
};

module.exports = {
    addMember,
    getMembers,
    getMemberById,
    updateMember,
    deleteMember
};