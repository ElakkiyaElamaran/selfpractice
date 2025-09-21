import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name:'filterPipe'
})
export class FilterPipe implements PipeTransform {

  transform(items:any[],searchText:string) :any[] {
   console.log(searchText,items);
    if(!searchText)
    {

      return items;
    }
   
    return items.filter((item:any)=>
      item.name?.toLowerCase().includes(searchText.toLowerCase())
    );
  }

}
