import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoggingService {
  logError(message: string) {
    console.warn('LoggingService: ' + message);
  }
}
