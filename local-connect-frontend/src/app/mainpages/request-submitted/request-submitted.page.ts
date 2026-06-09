import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface RequestDetails {
  id: string;
  submitted: string;
  description: string;
  status: string;
}

@Component({
  selector: 'app-request-submitted',
  templateUrl: './request-submitted.page.html',
  styleUrls: ['./request-submitted.page.scss'],
  standalone: false
})
export class RequestSubmittedPage implements OnInit {
  phoneNumber: string = '1-800-123-4567';
  requestDetails: RequestDetails = {
    id: '#ABC123',
    submitted: 'May 10, 2025, 2:15 PM',
    description: 'Issue with booking service',
    status: 'Pending'
  };

  constructor(private router: Router) { }

  ngOnInit() {
    // In a real app, you would get this data from a service or state management
    const storedDetails = localStorage.getItem('requestDetails');
    if (storedDetails) {
      this.requestDetails = JSON.parse(storedDetails);
    }
  }

  backToHome() {
    this.router.navigate(['/home']);
  }
}