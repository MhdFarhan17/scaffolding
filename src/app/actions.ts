'use server';

import { OrderSummary } from '@/types';
import { Resend } from 'resend';

// Provide a fallback for local dev if RESEND_API_KEY is not set
const resend = new Resend(process.env.RESEND_API_KEY || 're_123456789');

export async function sendOrderNotification(orderSummary: OrderSummary) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.warn('RESEND_API_KEY is not set. Mocking email send:', orderSummary);
      return { success: true, message: 'Mock email sent successfully' };
    }

    const emailHtml = `
      <h1>New Rental Order Request</h1>
      <p><strong>Customer Name:</strong> ${orderSummary.customer.name}</p>
      <p><strong>Phone:</strong> ${orderSummary.customer.phone}</p>
      <p><strong>Address:</strong> ${orderSummary.customer.address}</p>
      <p><strong>Rental Duration:</strong> ${orderSummary.customer.rentalDurationDays} days</p>
      ${orderSummary.customer.notes ? `<p><strong>Notes:</strong> ${orderSummary.customer.notes}</p>` : ''}
      
      <h2>Order Items</h2>
      <ul>
        ${orderSummary.items.map(item => `
          <li>${item.quantity}x ${item.product.name} - $${(item.quantity * item.product.price_per_day * orderSummary.customer.rentalDurationDays).toFixed(2)}</li>
        `).join('')}
      </ul>
      
      <h3>Total Estimated Price: $${orderSummary.totalPrice.toFixed(2)}</h3>
    `;

    const data = await resend.emails.send({
      from: 'ScaffoldPro <onboarding@resend.dev>', // Update with a verified domain later
      to: ['owner@scaffoldpro.com'], // Update with actual owner email
      subject: `New Order from ${orderSummary.customer.name}`,
      html: emailHtml,
    });

    return { success: true, data };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: 'Failed to send email notification.' };
  }
}
