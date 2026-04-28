import { CommonModule, JsonPipe } from '@angular/common';
import { compileNgModule } from '@angular/compiler';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { pipe } from 'rxjs';

@Component({
  selector: 'app-side-bar',
  imports: [RouterModule, TranslateModule, CommonModule],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css',
})
export class SideBar {


}
