import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {provideNativeDateAdapter} from '@angular/material/core';
import {DateFilterFn, MatDatepickerModule} from '@angular/material/datepicker';
import {MatFormFieldModule} from '@angular/material/form-field';

const blockFirst: DateFilterFn<Date> = date => date?.getDate() !== 1;
const blockSecond: DateFilterFn<Date> = date => date?.getDate() !== 2;
const allowAll: DateFilterFn<Date> = () => true;

function createRange() {
  return new FormGroup({
    start: new FormControl(new Date(2020, 0, 1)),
    end: new FormControl(new Date(2020, 0, 2)),
  });
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatDatepickerModule],
  providers: [provideNativeDateAdapter()],
  template: `
    <h1>Replacing a date range filter</h1>
    <p>Both ranges stay on January 1–2, 2020. Only the filters change.</p>
    @for (test of cases; track test) {
      <section>
        <h2>{{test.title}}</h2>
        <mat-form-field>
          <mat-label>Selected dates</mat-label>
          <mat-date-range-input [formGroup]="test.range" [dateFilter]="test.filter"
                                [rangePicker]="picker">
            <input matStartDate formControlName="start" aria-label="Start" readonly>
            <input matEndDate formControlName="end" aria-label="End" readonly>
          </mat-date-range-input>
          <mat-date-range-picker #picker />
        </mat-form-field>
        <div><button (click)="test.filter = test.next" [disabled]="test.filter === test.next">
          {{test.action}}
        </button></div>
        <p>Expected after click: <b>{{test.expected}}</b></p>
        <p>Actual form status: <strong>{{test.range.status}}</strong></p>
        <p>End has matDatepickerFilter: {{test.range.controls.end.hasError('matDatepickerFilter')}}</p>
      </section>
    }
    <p>Reload to start over.</p>
  `,
  styles: `
    :host {display:block; max-width:36rem; margin:auto; padding:1rem; font:16px/1.4 system-ui}
    h1 {font-size:1.4rem}
    h2 {font-size:1.1rem}
    section {border-top:1px solid #abc}
    button {padding:.5rem .75rem; font:inherit}
    p {margin:.5rem 0}
  `,
})
class App {
  readonly cases = [
    {title: '1. January 1 is initially blocked', range: createRange(), filter: blockFirst,
     action: 'Block January 2 instead', next: blockSecond, expected: 'INVALID'},
    {title: '2. January 2 is initially blocked', range: createRange(), filter: blockSecond,
     action: 'Allow both dates', next: allowAll, expected: 'VALID'},
  ];
}

bootstrapApplication(App);
