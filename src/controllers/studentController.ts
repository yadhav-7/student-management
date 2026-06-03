import { Request, Response } from 'express';
import { IstudentService } from '../services/IstudentService';

export class Studentcontroller {
    private studentService: IstudentService;
    constructor(studentService: IstudentService) {
        this.studentService = studentService;
    };
    public async getStudent(req: Request, res: Response): Promise<void> {
        try {
            const students = await this.studentService.getStudent();
            return res.render('index', { students });
        } catch (error) {
            console.error('error in student controller', error);
        };
    };

    public async createStudent(req: Request, res: Response): Promise<any> {
        try {
            const response = await this.studentService.createStudent(req.body)
            return res.status(201).json(response)
        } catch (error) {
            console.error(error);

            return res.status(500).json({
                message: 'Internal server error',
                status: false
            });
        }
    }

    public async updateStudent(req: Request, res: Response): Promise<any> {
        try {
            const id = req.params.id as string;
            const response = await this.studentService.updateStudent(id, req.body);
            return res.status(201).json(response)
        } catch (error) {
            console.error('error in update student controller',error)
            return res.status(500).json({
                message: 'Internal server error',
                status: false
            });
        };
    };

    public async deleteStudent(req:Request,res:Response):Promise<any>{
        try {
            
            const id = req.params.id as string
            const response = await this.studentService.deleteStudent(id)
            return res.status(201).json(response)
        } catch (error) {
            console.error(error)
            return res.status(501).json({message:'Internal server error',status:false})
        }
    }
};