import { AbstractControl, FormArray, FormGroup, ValidationErrors } from '@angular/forms';


async function sleep(){
  return new Promise( resolve=>{
    setTimeout( ()=>{
      resolve(true)
    }, 2500)
  })
}

export class FormUtils{
  static namePattern = '([a-zA-Z]+) ([a-zA-Z]+)';
  static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';

  static isInvalidField(form: FormGroup, fielName: string): boolean | null{
    return (form.controls[fielName].errors && form.controls[fielName].touched)
  }

  static isValidFieldInArray(formArray: FormArray, index: number){
    return (formArray.controls[index].errors && formArray.controls[index].touched)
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

        case 'email':
          return `Favor de ingresar un correo válido`

        case 'emailTaken':
          return `El correo electrónico ya esta registrado`

        case 'striderTaken':
          return ` ya esta siendo usado por otro usuario`

        case 'pattern':
          if( errors['pattern'].requiredPattern === this.emailPattern){
            return 'El correo electrónico no es permitido...'
          }
          return 'Error de patrón contra expresión regular'

        default:
          return `Error de validación no controlado. ${key}`;
      }
    }

    return null;
  }

  static getFieldArrayError(form: FormArray, field: number): string | null{
    // return null;
    if( !form.controls[field] ) return null

    const errors= form.controls[field].errors ?? {}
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

  static isFieldOneEqualFieldTwo(field1: string, field2: string){
    return (formGroup: AbstractControl)=>{
      const field1Value= formGroup.get(field1)?.value
      const field2Value= formGroup.get(field2)?.value

      return field1Value === field2Value ? null : { passwordsNotEqual: true}
    }
  }

  static async checkingServerResponse(control: AbstractControl): Promise<ValidationErrors | null>{
    console.log('Validando servidor');

    await sleep();
    const formValue= control.value

    if(formValue === 'hola@mundo.com'){
      return{
        emailTaken: true,
      }
    }

    return null
  }

  static notStrider(control: AbstractControl): ValidationErrors | null{
    const formValue= control.value
    if(formValue.toLowerCase() === 'strider'){
      return{
        striderTaken: true
      }
    }


    return null;
  }

}
