import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedData {
  userData = {
    id: 1,
    nom: 'Enes',
    username: 'Enes',
    email: 'Enes@gmail.com',
    inscription: 'basic'
  };

  checkEligibility(): boolean {
    if (this.userData.inscription === 'basic' || this.userData.email.endsWith('@gmail.com')) {
      return true;
    }
    return false;
  }

  getUserData(): Observable<any> {
    // Retourne un Observable avec les données utilisateur
    return of(this.userData);
  }
}

