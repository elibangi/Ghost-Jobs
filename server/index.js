import startApp from "./app.js";
import express from 'express';
const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

startApp(port);