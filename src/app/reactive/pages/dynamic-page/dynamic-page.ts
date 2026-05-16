import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/forms-utils';

@Component({
  selector: 'app-dynamic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './dynamic-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicPage {
  private formBuilder= inject(FormBuilder)
  formUtils= FormUtils

  myForm: FormGroup= this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    favoriteGames: this.formBuilder.array(
      [
        ['Metal Gear', [Validators.required]],
        ['Death Stranding', [Validators.required]]
      ],
      Validators.minLength(2),
    )
  })

  newFavorite= new FormControl('', Validators.required)
  // newFavorite= this.formBuilder.control([])

  get favoriteGames(){
    return this.myForm.get('favoriteGames') as FormArray;
  }

  onAddFavorites(){
    if( this.newFavorite.invalid) return

    const newGame= this.newFavorite.value;
    this.favoriteGames.push(this.formBuilder.control(newGame, Validators.required))

    this.newFavorite.reset()
  }

  onDeleteFavorite(index: number){
    this.favoriteGames.removeAt(index);
  }

  onSubmit(){
    console.log(this.myForm.value);

    this.myForm.markAllAsTouched()
  }
}
