import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nuevo-servicio',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './nuevo-servicio.html',
  styleUrl: './nuevo-servicio.css'
})
export class NuevoServicioComponent {
  servicioForm: FormGroup;
  submitted = false;
  selectedFileName = '';
  showConfirmModal = false;
  showSuccessModal = false;

  constructor(private formBuilder: FormBuilder, private router: Router) {
    this.servicioForm = this.formBuilder.group({
      producto: ['', [Validators.required]],
      cantidad: ['', [Validators.required, Validators.min(1)]],
      usuario: ['', [Validators.required]],
      comentarios: ['', [Validators.required, Validators.minLength(5)]],
      imagen: ['', [Validators.required]],
      costoUnitario: ['', [Validators.required, Validators.min(0)]],
      monto: ['', [Validators.required, Validators.min(0)]],
      tipoPago: ['', [Validators.required]]
    });
  }

  get f() {
    return this.servicioForm.controls;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
    }
  }

  onCancel(): void {
    this.servicioForm.reset();
    this.selectedFileName = '';
    this.submitted = false;
  }

  onConfirmarSalida(): void {
    this.submitted = true;

    if (this.servicioForm.invalid) {
      return;
    }

    this.showConfirmModal = true;
  }

  closeConfirmModal(): void {
    this.showConfirmModal = false;
  }

  confirmSubmit(): void {
    this.showConfirmModal = false;

    console.log('Nuevo Servicio:', {
      producto: this.servicioForm.value.producto,
      cantidad: this.servicioForm.value.cantidad,
      usuario: this.servicioForm.value.usuario,
      comentarios: this.servicioForm.value.comentarios,
      imagen: this.selectedFileName
    });

    this.showSuccessModal = true;
  }

  closeSuccessModal(): void {
    this.showSuccessModal = false;
    this.servicioForm.reset();
    this.selectedFileName = '';
    this.submitted = false;
  }

  goToMenu(): void {
    this.showSuccessModal = false;
    this.router.navigate(['/menu']);
  }
}
