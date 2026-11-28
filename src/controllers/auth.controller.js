import { createNewUser, getUserByEmail } from "../services/user.service.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


// Factory: takes a role ("student" | "admin") and returns a controller
// that registers a new user with that role. The role is fixed by the route,
// never read from the request body.
const signUp = (role) => async (req, res, next) => {
  try {
    const { lastName, firstName, email, password } = req.body;

    if (!lastName || !firstName || !email || !password) {
      return res
        .status(400)
        .json({ msg: "Required: [first name, last name, email, password]" });
    }

    const user = await createNewUser({
      lastName,
      firstName,
      email,
      password,
      role: role,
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

// for student self sign up
export const signUpAsStudent = signUp("student")

//for admins signing up new admins
export const signUpAsAdmin = signUp("admin")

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
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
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
