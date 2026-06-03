import { StudentService } from "../services/studentService";
import { Studentcontroller } from "../controllers/studentController";

export class dependencyinjector{
    private static studentService:StudentService = new StudentService();
    private static studentController:Studentcontroller = new Studentcontroller(dependencyinjector.studentService);
    
    public static getStudentController():Studentcontroller{
        return dependencyinjector.studentController;
    }
}