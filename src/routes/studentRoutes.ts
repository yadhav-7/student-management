import express from 'express'
const route = express.Router()
import { dependencyinjector } from '../di/dependencyinjector';
const studentController = dependencyinjector.getStudentController();
route.get('/', (req, res) => studentController.getStudent(req, res));
route.post('/addStudent',(req,res)=> studentController.createStudent(req,res));
route.put('/updateStudent/:id',(req,res)=>studentController.updateStudent(req,res));
route.delete('/deleteStudent/:id',(req,res)=>studentController.deleteStudent(req,res));
export default route