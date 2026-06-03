"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentService = void 0;
const studentSchems_1 = require("../model/studentSchems");
class StudentService {
    getStudent() {
        return __awaiter(this, void 0, void 0, function* () {
            return studentSchems_1.Student.find();
        });
    }
    ;
    createStudent(studentData) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const exists = yield studentSchems_1.Student.findOne({ name: studentData.name });
                if (exists) {
                    return {
                        message: 'Student already exists',
                        status: false
                    };
                }
                const student = new studentSchems_1.Student(studentData);
                yield student.save();
                return { message: 'create student successfull', status: true, data: student };
            }
            catch (error) {
                console.error(error);
                return {
                    message: 'Failed to create student',
                    status: false
                };
            }
            ;
        });
    }
    ;
    updateStudent(id, studentData) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                console.log('id', id);
                if (!studentData) {
                    return { message: `please try again later`, status: false };
                }
                const student = yield studentSchems_1.Student.findByIdAndUpdate(id, studentData, { new: true });
                if (!student) {
                    return { message: `there is no student name with ${studentData.name}`, status: false };
                }
                return { message: 'Update successfull', status: true, data: student };
            }
            catch (error) {
                console.error('error in update student service', error);
                return {
                    message: "Something went wrong. Please try again later.",
                    status: false
                };
            }
        });
    }
    deleteStudent(id) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const student = yield studentSchems_1.Student.findByIdAndDelete(id);
                if (!student) {
                    return { message: `Student with id ${id} not found`, status: false };
                }
                return { message: 'delete succesfull', status: true };
            }
            catch (error) {
                return { message: 'failed to delete', status: false };
            }
        });
    }
}
exports.StudentService = StudentService;
;
