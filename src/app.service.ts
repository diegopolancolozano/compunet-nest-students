import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  private students = [{
    id: 1,
    name: "dieguin",
    age: 19
  },{
    id: 2,
    name: "pepe",
    age: 20
  },{
    id: 3,
    name: "juan",
    age: 21
  }]

  getHello(): string {
    return 'Hello World!';
  }

  getStudentById(id: number){
    const student = this.students.find(student => student.id === id)
    return student;
  }

  getAllStudent(){
    return this.students;
  }

}
