import { Component } from '@angular/core';
import { Observable, of, toArray } from 'rxjs';
import { NetworkService } from 'src/app/service/network.service';

@Component({
  selector: 'app-get-all',
  templateUrl: './get-all.component.html',
  styleUrls: ['./get-all.component.css']
})
export class GetAllComponent {
    data$:Observable<any[]>=of([]);
    final$:Observable<any[]>=of([]);
    searchText:string='';
    list:any[]=[];
constructor(private ss:NetworkService)
  {
     this.getData();
  }
   getData()
    {
   this.ss.getAll().subscribe((data)=>
  {
    this.list=data;
    //console.log(this.list);
  });
}
}
