const User = require("./module"); // adjust path if needed
const bcrypt = require("bcryptjs");

// SignUp User
const newUser = async (req, res) => {
  try {
    const { fullName, email, mobileNumber, password, role } = req.body;

    if (!fullName || !email || !mobileNumber || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      mobileNumber,
      password: hashed,
      role
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        mobileNumber: user.mobileNumber,
        role: user.role
      }
    });

  } catch (e) {
    console.error("Signup error:", e);
    res.status(500).json({
      message: e.message || "Server error"
    });
  }
};

const getEmployerSettings = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const deactivateAccount = async (req, res) => {
  const { id } = req.params;

  await User.findByIdAndUpdate(id, { isActive: false });

  res.json({ success: true, message: "Account deactivated" });
};

const deleteAccount = async (req, res) => {
  const { id } = req.params;

  await User.findByIdAndDelete(id);

  res.json({ success: true, message: "Account deleted" });
};

const changePassword = async (req, res) => {
  try {

    const { userId, currentPassword, newPassword } = req.body;

    if (!userId || !currentPassword || !newPassword) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(currentPassword, user.password);

    if (!match) {
      return res.status(400).json({ message: "Current password incorrect" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    user.password = hashed;
    await user.save();

    res.json({ success: true, message: "Password updated successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const toggleTwoFactor = async(req,res)=>{
 try{

   const { userId, enabled } = req.body;

   const user = await User.findByIdAndUpdate(
     userId,
     { twoFactorEnabled: enabled },
     { new:true }
   );

   res.json({
     success:true,
     twoFactorEnabled:user.twoFactorEnabled
   });

 }catch(err){
   res.status(500).json({message:"Server error"});
 }
};

module.exports = { newUser, getEmployerSettings, deactivateAccount, deleteAccount, changePassword, toggleTwoFactor };