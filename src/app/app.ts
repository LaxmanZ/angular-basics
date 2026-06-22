import { Component, signal } from '@angular/core';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Profile } from './profile/profile';
import { DataTypes } from './data-types/data-types';

@Component({
  selector: 'app-root',
  imports: [Login, Signup, Profile, DataTypes],
  templateUrl: './app.html',
  // template: `<h1>inline template {{name}}</h1>`,
  styleUrl: './app.css',
})
export class App {
  name = 'Roronova Zoro';
  email = 'zorolaxman@gmail.com';
  sum(a: number, b: number) {
    return a + b;
  }

  handleClick() {
    console.log('====================================');
    console.log('Function Call');
    console.log('====================================');
    this.handleOtherClicked();
  }

  handleOtherClicked() {
    console.log('====================================');
    console.log('other function clicked');
    console.log('====================================');
  }
}
