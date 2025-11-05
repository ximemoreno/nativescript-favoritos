import { Component, OnInit } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-settings',
  template: `
    <StackLayout>
      <TextField [(ngModel)]="ngrokUrl" hint="Ngrok URL"></TextField>
      <Button text="Guardar URL" (tap)="saveUrl()"></Button>

      <TextField [(ngModel)]="username" hint="Nombre de usuario"></TextField>
      <Button text="Guardar usuario" (tap)="saveUser()"></Button>
    </StackLayout>
  `
})
export class SettingsComponent implements OnInit {
  ngrokUrl: string;
  username: string;

  constructor(private searchService: SearchService) {}

  ngOnInit() {
    this.ngrokUrl = ApplicationSettings.getString('apiBaseUrl', '');
    this.username = ApplicationSettings.getString('username', '');
    if (this.ngrokUrl) this.searchService.setBaseUrl(this.ngrokUrl);
  }

  saveUrl() {
    ApplicationSettings.setString('apiBaseUrl', this.ngrokUrl);
    this.searchService.setBaseUrl(this.ngrokUrl);
    alert('URL guardada');
  }

  saveUser() {
    ApplicationSettings.setString('username', this.username);
    alert('Usuario guardado');
  }
}
