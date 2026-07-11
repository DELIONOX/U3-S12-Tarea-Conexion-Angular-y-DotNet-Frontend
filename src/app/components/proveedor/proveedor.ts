import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Proveedor as ProveedorModel} from '../../models/Proveedor';
import { ProveedorService } from '../../services/proveedor.service';

@Component({
  selector: 'app-proveedor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedor.html',
  styleUrl: './proveedor.css'
})
export class Proveedor implements OnInit {
  proveedores: ProveedorModel[] = [];
  currentProveedor: ProveedorModel = { id: 0, nombre: '', correo: '', activo: true };
  loading = false;
  isEditing = false;
  successMessage = '';
  errorMessage = '';

  constructor(private proveedorService: ProveedorService) { }

  ngOnInit(): void {
    this.obtenerProveedores();
  }

  obtenerProveedores(): void {
    this.loading = true;
    this.proveedorService.obtenerTodos().subscribe({
      next: (data) => {
        this.proveedores = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible conectar con la API.';
        this.loading = false;
      }
    });
  }

  guardarProveedor(): void {
    if (!this.currentProveedor.nombre.trim() || !this.currentProveedor.correo.trim()) {
      this.errorMessage = 'Todos los campos son obligatorios.';
      return;
    }

    if (this.isEditing) {
      this.proveedorService.actualizar(this.currentProveedor.id, this.currentProveedor).subscribe({
        next: () => {
          this.successMessage = 'Proveedor actualizado correctamente.';
          this.obtenerProveedores();
          this.limpiarFormulario();
        },
        error: () => this.errorMessage = 'No se pudo actualizar el proveedor.'
      });
    } else {
      this.proveedorService.crear(this.currentProveedor).subscribe({
        next: () => {
          this.successMessage = 'Proveedor registrado correctamente.';
          this.obtenerProveedores();
          this.limpiarFormulario();
        },
        error: () => this.errorMessage = 'No se pudo registrar el proveedor.'
      });
    }
  }

  actualizarProveedor(proveedor: ProveedorModel): void {
    this.currentProveedor = { ...proveedor };
    this.isEditing = true;
  }

  eliminarProveedor(id: number): void {
    if (!confirm('¿Desea eliminar este proveedor?')) return;

    this.proveedorService.eliminar(id).subscribe({
      next: () => {
        this.successMessage = 'Proveedor eliminado correctamente.';
        this.obtenerProveedores();
      },
      error: () => this.errorMessage = 'No se pudo eliminar el proveedor.'
    });
  }

  limpiarFormulario(): void {
    this.currentProveedor = { id: 0, nombre: '', correo: '', activo: true };
    this.isEditing = false;
  }
}