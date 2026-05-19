import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/forms-utils';

@Component({
  selector: 'app-switches-page',
  imports: [JsonPipe, ReactiveFormsModule,],
  templateUrl: './switches-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SwitchesPage {
  private formBuilder= inject(FormBuilder)
  formUtils= FormUtils;

  myForm: FormGroup= this.formBuilder.group({
    // gender: ['M', Validators.required],
    gender: [, Validators.required],
    wantNotifications: [true],
    termsAndConditions: [false, Validators.requiredTrue],
  })

  onSubmit(){
    console.log(this.myForm.value)
    this.myForm.markAllAsTouched()
  }
}
