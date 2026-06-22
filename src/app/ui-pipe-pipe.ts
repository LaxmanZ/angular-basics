import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'uiPipe',
})
export class UiPipePipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
