 import { HttpClient } from '@angular/common/http';
 import { Injectable, inject } from '@angular/core';
 import { Router } from '@angular/router';
 import { LocalStorageService } from '../../adapters/storage/local-storage.service';
 import { BehaviorSubject, Observable, ignoreElements, map, tap } from 'rxjs';
 import { IResponseSingIn, KEY_STORAGE, User } from '../../../domain/entities/storage.enum';
 import { URL_AUTH_SIGNIN } from '../../../../shared/config/config';
 import { environment } from '../../../../../environments/environment';

 @Injectable({
   providedIn: 'root'
 })
 export class AuthService {


   private __httpClient = inject(HttpClient);
   private _router = inject(Router);

   private _localStorageService = inject(LocalStorageService);
   private user = new BehaviorSubject<User | null >(null);
   private jwt = new BehaviorSubject<string | null >(null);

   user$ = this.user.asObservable();
   jwt$ = this.jwt.asObservable();

   isLoggedIn$: Observable<boolean> = this.jwt$.pipe(map(Boolean));


   constructor(){
     this.loadUserFromLocalStorage();
   }


  login(email: string, password: string, recaptchaToken: string): Observable<IResponseSingIn> {
    return this.__httpClient.post<IResponseSingIn>(
      `${environment.URL_SEMINARIO}${URL_AUTH_SIGNIN}`,
      { email, password, recaptcha_token: recaptchaToken }
    ).pipe(
      tap((response: IResponseSingIn) => this.handleLoginResponse(response)),
      tap(() => this.redirectToDahboard()),
      ignoreElements()
    );
  }

   logout(): void {
     this.removeUserFromLocalStorage();
     this._router.navigateByUrl('/auth/login');
   }

   private handleLoginResponse(response: IResponseSingIn): void {
     this.saveTokenToLocalStore(response);
     this.pushNewJWT(response.access_token);
     this.pushNewUser(response.user);

   }


   private redirectToDahboard():void{
    location.reload();
     this._router.navigateByUrl('/admin/dashboard');
   }


   private saveTokenToLocalStore(response: IResponseSingIn): void {
     this._localStorageService.setItem(KEY_STORAGE.DATA_USER, response);
   }

   private loadUserFromLocalStorage(): void {
     const authData = this._localStorageService.getItem<IResponseSingIn>(KEY_STORAGE.DATA_USER);
     if (authData) {
       this.pushNewJWT(authData.access_token);
       this.pushNewUser(authData.user);
     }
   }


   private removeUserFromLocalStorage(): void {
     this._localStorageService.removeItem(KEY_STORAGE.DATA_USER);
     this.pushNewJWT(null);
     this.pushNewUser(null);
   }

   private pushNewJWT(token: string | null): void {
     this.jwt.next(token);
   }

   private pushNewUser(user: User | null): void {
     this.user.next(user);
   }



 }
