import dotenv from "dotenv";
import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config();

export const register = async (req, res) => {
  const { name, email, password, gender, country } = req.body;
  try {
    const isPresent = await User.findOne({ email });
    if (isPresent) {
      return res
        .status(400)
        .send({ status: "error", message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      gender,
      country,
    });

    await newUser.save();

    res
      .status(201)
      .send({ status: "success", message: "Successfully registered" });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .send({ status: "error", message: "User does not exist" });
    }

    const verify = await bcrypt.compare(password, user.password);

    if (!verify) {
      return res
        .status(400)
        .send({ status: "error", message: "Invalid Credentials" });
    }

    const payload = { id: user._id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.cookie("token", token, { httpOnly: true });

    return res.status(200).send({
      status: "success",
      message: "Successfully logged in",
      token: token,
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).send({ status: "error", error: error.message });
  }
};

export const viewProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(404)
        .send({ status: "error", message: "User does not exist" });
    }

    res.status(200).send({ status: "success", user: user });
  } catch (error) {
    console.error(error.message);
  }
};
