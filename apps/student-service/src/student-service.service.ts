import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentServiceService {
  getHello(): string {
    return 'STUDENT_SERVICE!';
  }
}
