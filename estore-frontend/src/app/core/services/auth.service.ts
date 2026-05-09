import { Injectable, computed, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http'; // 🔴 Ajout de HttpParams
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, RegisterRequest, User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // 🔴 CORRECTION 1 : On pointe vers /users au lieu de /auth
  private readonly apiUrl = `${environment.apiUrl}/users`; 
  
  private readonly currentUserSignal = signal<User | null>(this.getStoredUser());

  currentUser = computed(() => this.currentUserSignal());
  isLoggedIn = computed(() => !!this.currentUserSignal());

  constructor(private http: HttpClient) {}

  register(payload: RegisterRequest): Observable<User> {
    // L'inscription reste en format JSON normal (RequestBody)
    return this.http.post<User>(`${this.apiUrl}/register`, payload);
  }

  login(payload: LoginRequest): Observable<User> {
    // 🔴 CORRECTION 2 : On transforme le JSON en paramètres d'URL pour Spring Boot (RequestParam)
    const params = new HttpParams()
      .set('email', payload.email)
      .set('password', payload.password);

    // On envoie 'null' pour le corps de la requête, et on passe les paramètres
    return this.http.post<User>(`${this.apiUrl}/login`, null, { params }).pipe(
      tap((user) => this.storeUser(user))
    );
  }

  logout(): void {
    localStorage.removeItem('estore_user');
    this.currentUserSignal.set(null);
  }

  getUserId(): number {
    return this.currentUserSignal()?.id ?? 0;
  }

  getToken(): string {
    return this.currentUserSignal()?.token ?? '';
  }

  setUser(user: User): void {
    this.storeUser(user);
  }

  private storeUser(user: User): void {
    localStorage.setItem('estore_user', JSON.stringify(user));
    this.currentUserSignal.set(user);
  }

  private getStoredUser(): User | null {
    const raw = localStorage.getItem('estore_user');
    return raw ? JSON.parse(raw) as User : null;
  }
}
