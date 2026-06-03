import { IstudentService } from "./IstudentService";
import { Student, Istudent } from '../model/studentSchems';

export class StudentService implements IstudentService {
    public async getStudent(): Promise<Istudent[]> {
        return Student.find().sort({name:1});
    };

    public async createStudent(studentData: Partial<Istudent>): Promise<{ message: string, status: boolean, data?: Istudent }> {
        try {
            const exists = await Student.findOne({ name: studentData.name })
            if (exists) {
                return {
                    message: 'Student already exists',
                    status: false
                };
            }
            const student = new Student(studentData);
            await student.save();
            return { message: 'create student successfull', status: true, data: student }
        } catch (error) {
            console.error(error);
            return {
                message: 'Failed to create student',
                status: false
            };
        };
    };

    public async updateStudent(id: string, studentData: Partial<Istudent>): Promise<{ message: string, status: boolean, data?: Istudent }> {
        try {
            console.log('id', id)
            if (!studentData) {
                return { message: `please try again later`, status: false };
            }
            const student = await Student.findByIdAndUpdate(id, studentData, { new: true });
            if (!student) {
                return { message: `there is no student name with ${studentData.name}`, status: false };
            }
            return { message: 'Update successfull', status: true, data: student };
        } catch (error) {
            console.error('error in update student service', error)
            return {
                message: "Something went wrong. Please try again later.",
                status: false
            };
        }
    }

    public async deleteStudent(id: string): Promise<{ message: string, status: boolean }> {
        try {

            const student = await Student.findByIdAndDelete(id);
            if (!student) {

                return { message: `Student with id ${id} not found`, status: false }
            }

            return { message: 'delete succesfull', status: true }
        } catch (error) {
            return { message: 'failed to delete', status: false }
        }
    }
};