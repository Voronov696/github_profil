import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    message: ''
  };

  status: 'sent' | 'error' | null = null;
  errorMessage: string | null = null;
  isSubmitting = false;

  private formspreeEndpoint = 'https://formspree.io/f/xblpyrbe'; 

  constructor(private http: HttpClient) {}

  onSubmit() {
    // Сбросим предыдущие ошибки
    this.status = null;
    this.errorMessage = null;
    this.isSubmitting = true;

    // Валидация email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.formData.email)) {
      this.status = 'error';
      this.errorMessage = 'Please enter a valid email address.';
      this.isSubmitting = false;
      return;
    }

    // Отправка
    this.http.post(this.formspreeEndpoint, this.formData).subscribe({
      next: () => {
        this.status = 'sent';
        this.formData = { name: '', email: '', message: '' };
        this.isSubmitting = false;
        setTimeout(() => this.status = null, 5000);
      },
      error: (err) => {
        this.status = 'error';
        this.errorMessage = 'Failed to send message. Please try again later.';
        this.isSubmitting = false;
        setTimeout(() => {
          this.status = null;
          this.errorMessage = null;
        }, 5000);
      }
    });
  }
}