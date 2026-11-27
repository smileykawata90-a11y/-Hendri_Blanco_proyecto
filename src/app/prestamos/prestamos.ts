import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Implemento {
  id: number;
  nombre: string;
  categoria: string;
  disponibles: number;
}

interface Prestamo {
  id: number;
  aprendiz: string;
  implemento: string;
  cantidad: number;
  fecha: string;
  devuelto: boolean;
}

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './prestamos.html',
  styleUrl: './prestamos.css'
})
export class PrestamosComponent {
  implementos: Implemento[] = [
    { id: 1, nombre: 'Balón de fútbol', categoria: 'Deportes de equipo', disponibles: 3 },
    { id: 2, nombre: 'Balón de baloncesto', categoria: 'Deportes de equipo', disponibles: 2 },
    { id: 3, nombre: 'Raqueta de tenis', categoria: 'Deportes individuales', disponibles: 4 },
    { id: 4, nombre: 'Cuerda de salto', categoria: 'Acondicionamiento físico', disponibles: 5 },
  ];

  prestamos: Prestamo[] = [];
  contadorId = 1;

  nombreAprendiz: string = '';
  implementoSeleccionadoId: number | null = null;
  cantidadSolicitada: number | null = null;

  mensajeError: string = '';
  mensajeExito: string = '';

  registrarPrestamo() {
    this.mensajeError = '';
    this.mensajeExito = '';

    if (!this.nombreAprendiz || this.nombreAprendiz.trim() === '') {
      this.mensajeError = 'El nombre del aprendiz es obligatorio.';
      return;
    }
    if (this.implementoSeleccionadoId === null) {
      this.mensajeError = 'Debe seleccionar un implemento.';
      return;
    }
    if (this.cantidadSolicitada === null || !Number.isInteger(this.cantidadSolicitada) || this.cantidadSolicitada <= 0) {
      this.mensajeError = 'La cantidad debe ser un número entero mayor que 0.';
      return;
    }
    if (this.cantidadSolicitada > 2) {
      this.mensajeError = 'La cantidad máxima por préstamo es 2.';
      return;
    }

    const implemento = this.implementos.find(i => i.id === Number(this.implementoSeleccionadoId))!;
    if (this.cantidadSolicitada > implemento.disponibles) {
      this.mensajeError = `Solo hay ${implemento.disponibles} unidades disponibles de ${implemento.nombre}.`;
      return;
    }

    implemento.disponibles -= this.cantidadSolicitada;

    this.prestamos.push({
      id: this.contadorId++,
      aprendiz: this.nombreAprendiz.trim(),
      implemento: implemento.nombre,
      cantidad: this.cantidadSolicitada,
      fecha: new Date().toLocaleString(),
      devuelto: false
    });

    this.mensajeExito = 'Préstamo registrado correctamente.';
    this.nombreAprendiz = '';
    this.implementoSeleccionadoId = null;
    this.cantidadSolicitada = null;
  }

  devolverPrestamo(prestamo: Prestamo) {
    if (prestamo.devuelto) return;
    prestamo.devuelto = true;
    const implemento = this.implementos.find(i => i.nombre === prestamo.implemento);
    if (implemento) {
      implemento.disponibles += prestamo.cantidad;
    }
  }
}