import { v4 as uuidv4 } from 'uuid';
    
import User from './users.model.js';
export function index(req, res) {
    const users = User.find();
    res.status(200).json(users);
}

export function show(req, res) {
    const id = req.params.id;
    const user = User.findById(id);

    if (user) {
        return res.status(200).json(user);
    } else {
        return res.status(404).json({ message: 'Not Found' });
    }
}

export function create(req, res) {
    const newUser = {
        username: req.body.username,
        email: req.body.email,
        created_at: new Date().toISOString()
    };
    const user = User.create(newUser);
    if (user) {
        res.status(201).json(user);
    } else {
        res.status(400).json({ message: 'Bad Request' });
    }

}

export function upsert(req, res) {
    const id = req.params.id;
    const user = {
        id: id,
        username: req.body.username,
        email: req.body.email
    };
    const updated = User.findOneAndUpdate(user);
    if (updated) {
        res.status(200).json(user);
    } else {
        res.status(201).json(user);
    }
}

export function destroy(req, res) {

    const id = req.params.id;
    const removed = User.remove(id);
    if (removed) {
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'Not Found' });
    }
}