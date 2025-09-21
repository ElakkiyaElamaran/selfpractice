import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NetworkService } from 'src/app/service/network.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent {
 formG!:FormGroup;
 constructor(private fb:FormBuilder,private ar:ActivatedRoute, private route:Router,private ss:NetworkService)
 {
   this.formG=this.fb.group({
     name:["",[Validators.required,Validators.minLength(3),Validators.maxLength(100)]],
     email:["",[Validators.required,Validators.pattern(/^[a-zA-Z0-9+%-.]+@[A-Za-z0-9]+\.[a-zA-Z]{2,3}$/)]]
    });
   }
 addInfo()
    {
      if(this.formG.valid)
      {
   this.ss.add(this.formG.value).subscribe((data)=>
           {
               alert("data added successfuly");
               this.formG.reset();
           });
          }
        }
 
}
