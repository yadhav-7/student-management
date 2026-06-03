import { Istudent } from '../model/studentSchems'

export interface IstudentService{
    getStudent():Promise<Istudent[]>;
    createStudent(studentData:Partial<Istudent>):Promise<{message:string,status:boolean}>;
    updateStudent(id:string,studentData:Partial<Istudent>):Promise<{message:string,status:boolean}>;
    deleteStudent(id:string):Promise<{message:string,status:boolean}>;
}