

import { Component, inject, Output, EventEmitter } from '@angular/core';
import { ReCaptchaV3Service } from 'ng-recaptcha';

@Component({
  standalone: true,
  selector: 'app-recaptCha',
  template: ``,
})
export class RecapChaComponent {
  @Output() tokenObtained = new EventEmitter<string>();
  private recaptChaService = inject(ReCaptchaV3Service);

  executeRecaptcha(action: string = 'login') {
    this.recaptChaService.execute(action).subscribe(token => {
      this.tokenObtained.emit(token);
    });
  }
}
