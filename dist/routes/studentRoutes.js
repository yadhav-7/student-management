"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const route = express_1.default.Router();
const dependencyinjector_1 = require("../di/dependencyinjector");
const studentController = dependencyinjector_1.dependencyinjector.getStudentController();
route.get('/', (req, res) => studentController.getStudent(req, res));
route.post('/addStudent', (req, res) => studentController.createStudent(req, res));
route.put('/updateStudent/:id', (req, res) => studentController.updateStudent(req, res));
route.delete('/deleteStudent/:id', (req, res) => studentController.deleteStudent(req, res));
exports.default = route;
