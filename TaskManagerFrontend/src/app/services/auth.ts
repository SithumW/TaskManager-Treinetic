import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {tap} from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class Auth {

  private apiUrl = "http://localhost:8081/api/auth";

  constructor(private http: HttpClient){}
    register(data : any){
      console.log(data);
      return this.http.post(`${this.apiUrl}/register`,data);

    }
    login(data:any){
      return this.http.post(`${this.apiUrl}/login`,data).pipe(
        tap((res:any)=>{
          console.log("001");

          console.log(res);
          localStorage.setItem('token',res.token);

          console.log("002");

        })
      );
    }
    

    logout(){
      localStorage.removeItem('token');
    }

    isLoggedIn():boolean{
      return !!localStorage.getItem('token');
    }
    getToken(){
      return localStorage.getItem('token');
    }

  }

