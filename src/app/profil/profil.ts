import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedData } from '../shared-data';

@Component({
  selector: 'app-profil',
  imports: [CommonModule, FormsModule],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil implements OnInit {
  // userData: {
  //   id: number;
  //   nom: string;
  //   username: string;
  //   email: string;
  //   inscription: string;
  // } = {
  //     id: 1,
  //     nom: 'Enes',
  //     username: 'Enes',
  //     email: 'Enes@gmail.com',
  //     inscription: 'basic'
  //   }

  private sharedData = inject(SharedData);
  dumyData: any;
  isEligible: boolean;
  apiData: any;

  constructor() {
    this.dumyData = this.sharedData.userData;
    this.isEligible = this.sharedData.checkEligibility();
  }
  ngOnInit(): void {
    this.getData();
  }
  getData(){
    this.sharedData.getUserData().subscribe((res: any) => {
      this.apiData = res;
    })
  }

  // isEligible: boolean=this.checkEligibility();
  // checkEligibility():boolean{
  //   if(this.userData.inscription==='basic' || this.userData.email.endsWith('@gmail.com')){
  //     return true;
  //   }
  //   return false;
  // }
  //constructor(private sharedData:SharedData){
  //  this.isEligible=this.sharedData.checkEligibility(this.userData.inscription);
  //}
}
