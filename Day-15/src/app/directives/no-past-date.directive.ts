import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appNoPastDate]',
  providers: [{ provide: NG_VALIDATORS, useExisting: NoPastDateDirective, multi: true }]
})
export class NoPastDateDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const today = new Date().toLocaleDateString('en-CA'); // yyyy-mm-dd, local time
    return control.value && control.value < today ? { pastDate: true } : null;
  }
}
