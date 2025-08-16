import {validationResult} from "express-validator"
import userModel from "../models/user.model.ts";

export const registerUser = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { fullName, password, email } = req.body;

    const isUserAlreadyRegistered = await userModel.findOne({ email: email });

    if (isUserAlreadyRegistered) {
        return res.status(400).json({ message: "User Already Registered" });
    }

    const hashedPassword = await userModel.hashedPassword(password);

    try {
        // const user = await userService.createUser({
        //     firstName: fullName.firstName,
        //     lastName: fullName.lastName,
        //     email,
        //     password: hashedPassword
        // });

        // // console.log(user);

        // const token = await user.generatedAuthtoken();

        // // console.log(token);

        // res.cookie('token', token);

        // res.status(201).json({ token, user });
    }
    catch (e) {
        console.log(e);
    }
    next();
}