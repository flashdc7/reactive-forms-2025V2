import { FormGroup } from '@angular/forms';


export class FormUtils{

  static isInvalidField(form: FormGroup, fielName: string): boolean | null{
    return (form.controls[fielName].errors && form.controls[fielName].touched)
  }

  static getFieldError(form: FormGroup, fieldName: string): string | null{
    // return null;
    if( !form.controls[fieldName] ) return null

    const errors= form.controls[fieldName].errors ?? {}
    for(const key of Object.keys(errors)){
      console.log('llave: ', key);

      switch(key){
        case 'required':
          return 'Este campo es requerido'

        case 'minlength':
          return `Mínimo de ${errors['minlength'].requiredLength} caracteres.`

        case 'min':
          return `Valor mínimo de ${errors['min'].min}`

        default:
          return null;
      }
    }

    return null;
  }

}
