import { Injectable } from '@nestjs/common';

@Injectable()
export class TeacherServiceService {
  getHello(): string {
    return 'TEACHER_SERVICE!';
  }
}
