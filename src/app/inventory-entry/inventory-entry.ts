import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inventory-entry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inventory-entry.html',
  styleUrl: './inventory-entry.css'
})
export class InventoryEntryComponent {
  entryForm: FormGroup;
  submitted = false;
  selectedFileName = '';
  showSuccessModal = false;

  constructor(private formBuilder: FormBuilder, private router: Router) {
    this.entryForm = this.formBuilder.group({
      repartidor: ['', [Validators.required]],
      tipo: ['', [Validators.required]],
      cantidad: ['', [Validators.required, Validators.min(1)]],
      imagen: ['', [Validators.required]]
    });
  }

  get f() {
    return this.entryForm.controls;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
    }
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.entryForm.invalid) {
      return;
    }

    console.log('Inventory Entry:', {
      repartidor: this.entryForm.value.repartidor,
      tipo: this.entryForm.value.tipo,
      cantidad: this.entryForm.value.cantidad,
      imagen: this.selectedFileName
    });

    // Show success modal
    this.showSuccessModal = true;

    // Reset form after successful submission
    this.entryForm.reset();
    this.selectedFileName = '';
    this.submitted = false;
  }

  closeModal(): void {
    this.showSuccessModal = false;
  }

  backToMenu(): void {
    this.showSuccessModal = false;
    this.router.navigate(['/menu']);
  }

  goToMenu(): void {
    this.router.navigate(['/menu']);
  }
}

