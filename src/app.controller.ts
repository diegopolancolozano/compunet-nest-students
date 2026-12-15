import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { StudentsDto } from './dto/students/students.Dto';
import { Students } from './interfaces/student.interface';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('/')
  //createStudent(@Body() student : StudentsDto){
  createStudent(@Body() student : Students){
    return this.appService.getAllStudent();
  }

  @Get('/getById/:id')
  getStudentById(@Param('id', ParseIntPipe) id){
    return this.appService.getStudentById(id);
  }

  @Get('/')
  getAllStudent(): StudentsDto[]{
    return this.appService.getAllStudent();
  }
}
