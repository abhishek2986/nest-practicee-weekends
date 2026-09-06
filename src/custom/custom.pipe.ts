import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';
import { log } from 'console';

@Injectable()
export class CustomPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    console.log('CustomPipe - value:', value);
    if (typeof value === 'object' && value !== null) {
      log(value.title.toUpperCase());
    }
  }
}
