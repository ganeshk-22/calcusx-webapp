import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calculator.html',
  styleUrls: ['./calculator.css'],
})
export class CalculatorComponent {
  expression = '';
  result = '';

  buttons = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '+', '='];

  constructor(private http: HttpClient) {}

  onClick(value: string) {
    if (value === '=') {
      this.calculate();
    } else {
      if (this.result) {
        this.expression = '';
        this.result = '';
      }
      this.expression += value;
    }
  }

  calculate() {
    let exp = this.expression.replace(/=$/, '');

    if (!exp || /[+\-*/.]$/.test(exp)) {
      this.result = 'Invalid';
      return;
    }

    const url = `${environment.apiUrl}/api/calculator/calculate`;
    this.http.post<any>(url, { expression: exp }).subscribe({
      next: (res) => {
        this.result = res.result.toString();
      },
      error: (err) => {
        console.error(err);
        this.result = 'Something went wrong';
      },
    });
  }

  clear() {
    this.expression = '';
    this.result = '';
  }

  backspace() {
    this.expression = this.expression.slice(0, -1);
    this.result = '';
  }
}
