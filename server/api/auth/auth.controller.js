import User from '../users/users.model.js';
import jwt from 'jsonwebtoken';

export function signup(req, res) {
    const { username, email, password } = req.body;
    const existingUser = User.find().find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const newUser = User.create({
        username: username,
        email: email,
        password: password
    })

    if (!newUser) {
        return res.status(400).json({ message: 'Bad Request' });
    }

    const token = jwt.sign({ id: newUser.id }, 'jwt_secret');
   
    return res.status(201).json({
        token: token,
        user: {
            id: newUser.id,
            username: newUser.name,
            email: newUser.email
        }
    });

}

export function login(req, res) {
    const { email, password } = req.body;

    const users = User.find();
    if (users.length === 0) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const user = users[0];

    return res.status(200).json({
        token: jwt.sign({ id: user.id }, 'jwt_secret'),
        user: {
            id: user.id,
            username: user.username,
            email: user.email
        }
    });
}

export function google(req, res) {
    const { token } = req.body;
    if (!token) {
        return res.status(400).json({ message: 'Bad Request' });
    }
    return res.status(200).json({ token: token });
}

export function logout(req, res) {
    return res.status(200).json({ message: 'Logged out' });
}

export function me(req, res) {
    return res.status(200).json({
        id: req.user.id,
        username: req.user.username,
        email: req.user.email
    })
}