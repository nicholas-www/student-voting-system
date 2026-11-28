import { createNewUser, getUserByEmail } from "../services/user.service.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signUp = async (req, res, next) => {
  try {
    const { lastName, firstName, email, password, role } = req.body;

    if (!lastName || !firstName || !email || !password || !role) {
      return res
        .status(400)
        .json({ msg: "Required: [name, email, password, role]" });
    }

    if (role === "admin") {
      if (req.user.role !== "admin") {
        return res.status(403).json({msg: "You do not have permission to perform this operation"})
      }
    }

    const user = await createNewUser({
      lastName,
      firstName,
      email,
      password,
      role,
    });

    res.status(200).json({
      msg: "User created.",
      data: {
        user: user,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Sign in controller
export const signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await getUserByEmail(email);

    if (!user) return res.status(401).json({ msg: "Invalid credentials" });

    // compare password to hashed password in db
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch)
      return res.status(401).json({ msg: "Invalid credentials" });

    // sign jwt token
    const token = jwt.sign({ user: user }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });

    res.status(200).json({
      msg: "Login successful!",
      data: {
        token: token,
      },
    });
  } catch (err) {
    next(err);
  }
};
