import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ThoughtDashboardComponent } from './components/thought-dashboard/thought-dashboard.component';
import { ThoughtFormComponent } from './components/thought-form/thought-form.component';
import { ThoughtCardComponent } from './components/thought-card/thought-card.component';
import { GetConfirmComponent } from './components/get-confirm/get-confirm.component';
import { MaterialModule } from "./material/material.module";
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './services/auth.interceptor';
import { ReactiveFormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http'

@NgModule({
  declarations: [
    AppComponent,
    ThoughtDashboardComponent,
    ThoughtFormComponent,
    ThoughtCardComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    ReactiveFormsModule,
    HttpClientModule

],
  providers: [{
    provide : HTTP_INTERCEPTORS,
    useClass : AuthInterceptor,
    multi : true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
