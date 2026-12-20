import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Payment } from '../models/payment.model';
import { ApiPaths } from '../shared/api-paths';

const API_URL = ApiPaths.payments;

@Injectable({ providedIn: 'root' })
export class PaymentService {
  constructor(private http: HttpClient) { }

  getPayPalClientId() {
    return this.http.get<{ clientId: string }>(`${API_URL}/paypal-client-id`);
  }

  capturePayPal(orderId: string) {
    return this.http.post(`${API_URL}/paypal-capture`, { orderId });
  }

  createPayPalOrder(amount: number, userId: number, paypalOrderId?: string) {
    let url = `${API_URL}/paypal?amount=${amount}&userId=${userId}`;
    if (paypalOrderId) {
      url += `&paypalOrderId=${encodeURIComponent(paypalOrderId)}`;
    }
    return this.http.get<{ id: string }>(url);
  }

  createStripeSession(amount: number, userId: number, email?: string) {
    const body: any = { amount, userId };
    if (email) {
      body.email = email;
    }
    return this.http.post<{ success: boolean; data: { url: string; amount: number; userId: number; description: string; note?: string } }>(`${API_URL}/stripe-session`, body);
  }

  getPaymentHistory(userId: number) {
    return this.http.get<{ success: boolean; message: string; data: Payment[] }>(`${API_URL}/history/${userId}`);
  }

  createPaymentIntent(userId: number, amount: number) {
    return this.http.post<{ clientSecret: string }>(`${API_URL}/intent`, { userId, amount });
  }

  // Méthodes SumUp
  createSumUpCheckout(amount: number, userId: number, description?: string) {
    return this.http.post<{
      success: boolean;
      message: string;
      data: {
        checkout_id: string;
        checkout_url: string;
        amount: number;
        currency: string;
        userId: number;
        description: string;
        merchant_code: string;
        status: string;
      }
    }>(`${API_URL}/sumup-checkout`, { 
      amount, 
      userId, 
      currency: 'EUR', 
      description: description || 'Paiement cours' 
    });
  }

  getSumUpCheckoutStatus(checkoutId: string) {
    return this.http.get<{
      success: boolean;
      status: string;
      data: any;
    }>(`${API_URL}/sumup-status/${checkoutId}`);
  }

  // ---- Admin methods (temporary role query param) ----
  adminListPayments(params: { status?: string; userId?: number; method?: string; from?: string; to?: string; page?: number; limit?: number } = {}) {
    const q: string[] = [];
    Object.entries(params).forEach(([k,v]) => { if (v!==undefined && v!==null && v!=='') q.push(`${k}=${encodeURIComponent(String(v))}`); });
    return this.http.get<{ success: boolean; message: string; data: { items: Payment[]; pagination: { total: number; page: number; limit: number; pages: number } } }>(`https://centre-culturel-olivier.fr/api/admin/payments?${q.join('&')}`);
  }

  adminUpdatePaymentStatus(id: number, status: string) {
    return this.http.patch<{ success: boolean; message: string; data: Payment }>(`https://centre-culturel-olivier.fr/api/admin/payments/${id}/status`, { status });
  }

  adminPaymentStats(range?: { from?: string; to?: string }) {
    const q: string[] = [];
    if (range?.from) q.push(`from=${encodeURIComponent(range.from)}`);
    if (range?.to) q.push(`to=${encodeURIComponent(range.to)}`);
    return this.http.get<{ success: boolean; message: string; data: { counts: any; revenue: any; byMethod: any[] } }>(`https://centre-culturel-olivier.fr/api/admin/payments/stats?${q.join('&')}`);
  }
}
