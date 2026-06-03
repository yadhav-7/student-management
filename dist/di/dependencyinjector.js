"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dependencyinjector = void 0;
const studentService_1 = require("../services/studentService");
const studentController_1 = require("../controllers/studentController");
class dependencyinjector {
    static getStudentController() {
        return dependencyinjector.studentController;
    }
}
exports.dependencyinjector = dependencyinjector;
dependencyinjector.studentService = new studentService_1.StudentService();
dependencyinjector.studentController = new studentController_1.Studentcontroller(dependencyinjector.studentService);
