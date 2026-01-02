
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';




@Component({
  selector: 'app-blank-layout',
  standalone: true,
  imports: [RouterOutlet , RouterLink , RouterLinkActive],
  templateUrl: './blank-layout.html'
})
export class BlankLayout {


}
