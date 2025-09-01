import { Request, Response } from 'express';
import { User } from '../models/User';

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ 
      message: 'Error fetching users', 
      error: error.message 
    });
  }
};

export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      res.status(404).json({ 
        message: 'User not found' 
      });
      return;
    }

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ 
      message: 'Error fetching user', 
      error: error.message 
    });
  }
};

export const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, role, isActive } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, role, isActive },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      res.status(404).json({ 
        message: 'User not found' 
      });
      return;
    }

    res.json({ 
      message: 'User updated successfully', 
      user 
    });
  } catch (error: any) {
    res.status(500).json({ 
      message: 'Error updating user', 
      error: error.message 
    });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    // Prevent users from deleting themselves
    if (req.params.id === req.user?.id) {
      res.status(400).json({ 
        message: 'Cannot delete your own account' 
      });
      return;
    }

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      res.status(404).json({ 
        message: 'User not found' 
      });
      return;
    }

    res.json({ 
      message: 'User deleted successfully' 
    });
  } catch (error: any) {
    res.status(500).json({ 
      message: 'Error deleting user', 
      error: error.message 
    });
  }
};