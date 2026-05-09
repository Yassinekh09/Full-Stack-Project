import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface ProfilePayload {
  phone: string;
  address: string;
  city: string;
  country: string;
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  
  constructor() {}

  // Simule la récupération depuis le serveur, mais lit dans la mémoire
  getProfile(userId: number): Observable<ProfilePayload> {
    const saved = localStorage.getItem(`sylux_profile_${userId}`);
    if (saved) {
      return of(JSON.parse(saved)).pipe(delay(400)); // Le delay simule le temps de réponse d'un vrai serveur
    }
    // Si rien n'est sauvegardé, on renvoie des champs vides
    return of({ phone: '', address: '', city: '', country: '' }).pipe(delay(400));
  }

  // Simule l'envoi au serveur, mais sauvegarde dans la mémoire
  updateProfile(userId: number, payload: ProfilePayload): Observable<ProfilePayload> {
    localStorage.setItem(`sylux_profile_${userId}`, JSON.stringify(payload));
    return of(payload).pipe(delay(500)); // Simule l'attente du backend
  }
}
