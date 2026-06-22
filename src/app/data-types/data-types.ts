import { Component } from '@angular/core';

@Component({
  selector: 'data-types',
  imports: [],
  templateUrl: './data-types.html',
  styleUrl: './data-types.css',
})
export class DataTypes {
  name: string = 'Laxman Bhajantri';
  // here below, we can assign more than one type with help of |
  data: string | number = 'Zoro';

  // if we don't know which data type it is or more than three data types then use any type
  other: any = true;

  handleFunction() {
    // let x = 20;  this is variable
    this.name = 'Manvit';
    // this.name = 30; error because, name is string,
    this.data = 20;

    this.other = 'Laxman';

    this.other = 20;

    this.other = false;

    this.other = {};
  }

  // in parameters also we need to assign data type
  handleSum(a: number, b: number) {
    return a + b;
  }
}
