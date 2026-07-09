import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface ExperimentTrackRequest {
  experimentId: string;
  action: string;
  userRole?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExperimentTrackingService {
  private apiUrl = 'http://localhost:8181/api/v1/experiments/track';

  constructor(private http: HttpClient) {}

  track(experimentId: string, action: string, userRole: string = 'UNKNOWN') {
    const request: ExperimentTrackRequest = { experimentId, action, userRole };
    // We subscribe to trigger the request, but we don't necessarily need to handle the response for simple tracking
    this.http.post(this.apiUrl, request).subscribe({
      next: () => console.log(`[Tracking] Success: ${experimentId} - ${action}`),
      error: (err) => console.error(`[Tracking] Error: ${experimentId}`, err)
    });
  }
}
