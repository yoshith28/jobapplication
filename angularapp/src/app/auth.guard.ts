


// import { Injectable } from '@angular/core';
// import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
// import { Observable } from 'rxjs';
// import { AuthService } from './services/auth.service';

// @Injectable({
//     providedIn: 'root'
// })
// export class AuthGuard implements CanActivate {

//     constructor(private auth: AuthService, private router: Router) { }
//     canActivate(
//         route: ActivatedRouteSnapshot,
//         state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

//         if (!this.auth.getUserId()) {
//             this.router.navigate(['/login']);
//             return false;
//         }
//         const routePath = route.url[0]?.path;
//         const role = this.auth.getUserRole();

//         if (routePath?.includes('add-job') || routePath == 'view-all-application') {
//             if (role !== 'ADMIN') {
//                 this.router.navigate(['/forbidden']);
//                 return false;
//             }
//         }
//         if (routePath === 'job-list' || routePath === 'my-application') {
//             if (role !== 'USER') {
//                 this.router.navigate(['/forbidden']);
//                 return false;
//             }
//         }
//         return true;
//     }

// }


// import { Injectable } from '@angular/core';
// import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthGuard implements CanActivate {
//   canActivate(
//     route: ActivatedRouteSnapshot,
//     state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
//     return true;
//   }
  
// }
