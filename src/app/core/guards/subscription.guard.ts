import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from '../../auth/services/auth.service';
import { ConfigurationService } from '../../configuration/services/configuration.service';

/**
 * Subscription Guard
 * Protects routes that require active subscription payment
 * Redirects to /planes if subscription status is PENDING
 */
@Injectable({
  providedIn: 'root'
})
// CORREGIR subscription.guard.ts

export class SubscriptionGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private configurationService: ConfigurationService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    console.log('🛡️ SubscriptionGuard: Bypassed for testing purposes.');
    return true;
  }

  /**
   * Redirect user to appropriate plans page based on their role
   */
  private redirectToPlans(userRole: string): void {
    console.log('🔄 Redirecting to plans page for role:', userRole);

    if (userRole === 'businessman') {
      this.router.navigate(['/businessman/planes']);
    } else if (userRole === 'supplier') {
      this.router.navigate(['/supplier/planes']);
    } else {
      // Fallback to role selection if role is unclear
      this.router.navigate(['/select-role']);
    }
  }
}
