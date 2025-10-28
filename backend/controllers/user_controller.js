const bcrypt = require('bcrypt');
const User = require('../models/user_model');

const createUser = async (req, res) => {

  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      console.log("⚠️ Missing required fields");
      return res.status(400).json({ message: "⚠️ Missing required fields" });
    }

    const existingUser = await User.findOne({ userName });

    if (existingUser)
      return res.status(409).json({ message: "❌ Username already taken" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    let photo = undefined;
    if (req.file) {
      photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    const newUser = await User.create({
      userName,
      email,
      password: hashedPassword,
      photo,
    });

    console.log("✅ User created:", newUser._id);
    return res.status(201).json({
      message: "✅ User created successfully",
      userId: newUser._id,
    });
  } catch (error) {
    console.error("❌ Error creating user:", error);
    return res.status(500).json({ message: "❌ Error while creating the user" });
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      console.log("⚠️ User not found");
      return res.status(404).json({ message: "❌ User not found" });
    }

    const { userName, email, password } = req.body;
    let photo = user.photo;

    if (req.file) {
      photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
      };
    }

    const updatedFields = {
      userName: userName || user.userName,
      email: email || user.email,
      password: password ? await bcrypt.hash(password, await bcrypt.genSalt(10)) : user.password,
      photo,
    };

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updatedFields,
      { new: true }
    );

    console.log("✅ User updated:", updatedUser._id);
    return res.status(200).json({
      message: "✅ User updated successfully",
      userId: updatedUser._id,
    });

  } catch (error) {
    console.error("❌ Error updating user:", error);
    return res.status(500).json({ message: "❌ Error while updating the user" });
  }
}

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      console.log("⚠️ User not found");
      return res.status(404).json({ message: "❌ User not found" });
    }

    await User.findByIdAndDelete(req.params.id);

    console.log("✅ User deleted:", req.params.id);
    return res.status(200).json({
      message: "✅ User deleted successfully",
      userId: req.params.id,
    });
  } catch (error) {
    console.error("❌ Error deleting user:", error);
    return res.status(500).json({ message: "❌ Error while deleting the user" });
  }
}


module.exports = { createUser, updateUser, deleteUser };
