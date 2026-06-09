import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact-support',
  templateUrl: './contact-support.page.html',
  styleUrls: ['./contact-support.page.scss'],
  standalone: false
})
export class ContactSupportPage implements OnInit {
  phoneNumber: string = '1-800-123-4567';
  emailAddress: string = 'support@localconnect.com';
  supportRequest = {
    subject: '',
    message: ''
  };

  constructor(private router: Router) { }

  ngOnInit() {
  }

  callNow() {
    window.open(`tel:${this.phoneNumber.replace(/-/g, '')}`);
  }

  sendEmail() {
    window.open(`mailto:${this.emailAddress}`);
  }

  submitRequest() {
    // In a real app, you would send the request to your backend
    // For demo purposes, we'll just navigate to the confirmation page
    const requestDetails = {
      id: '#ABC123',
      submitted: 'May 10, 2025, 2:15 PM',
      description: this.supportRequest.subject,
      status: 'Pending'
    };
    
    // Store request details to access them in the confirmation page
    localStorage.setItem('requestDetails', JSON.stringify(requestDetails));
    
    // Navigate to the confirmation page
    this.router.navigate(['/request-submitted']);
  }
}