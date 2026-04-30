import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/forms-utils';

@Component({
  selector: 'app-basic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './basic-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasicPage {
  formBuilder= inject(FormBuilder)
  formUtils= FormUtils;

  myForm:FormGroup= this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(3)] /** validadores sincronos */, []/* validadores asincronos*/],
    price: [0, [Validators.required, Validators.min(10)]],
    inStorage: [0, [Validators.required, Validators.min(0)]],
  })

  onSave(){
    if(this.myForm.invalid){
      this.myForm.markAllAsTouched()
      return
    }
    console.log(this.myForm.value);

    // pone los valores en blanco
    // this.myForm.reset()

    // pone valores que deseamos en los campos
    this.myForm.reset({
      name: 'ricardo',
      price: 44,
      inStorage: 25,
    })
  }
}
