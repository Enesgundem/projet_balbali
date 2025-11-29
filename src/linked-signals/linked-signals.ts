import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-linked-signals',
  imports: [CommonModule],
  templateUrl: './linked-signals.html',
  styleUrl: './linked-signals.css',
})
export class LinkedSignals {
  // Calculateur avec linkedSignal
  quantity = signal(1);
  unitPrice = signal(100);
  total = computed(() => this.quantity() * this.unitPrice());

  // Convertisseur Euro ↔ Dollar
  sourceCurrency = signal<'EUR' | 'USD'>('EUR');
  euro = signal(114);
  exchangeRate = signal(1.06);
  
  // Conversion bidirectionnelle : EUR vers USD
  dollar = computed(() => this.euro() * this.exchangeRate());

  // Méthode pour mettre à jour l'euro depuis le dollar (conversion inverse)
  updateEuroFromDollar(dollarValue: number): void {
    this.euro.set(dollarValue / this.exchangeRate());
  }

  // Méthode pour mettre à jour la valeur selon la devise source
  updateSourceAmount(value: number): void {
    if (this.sourceCurrency() === 'EUR') {
      this.euro.set(value);
    } else {
      // Si la source est USD, on met à jour l'euro en calculant depuis le dollar
      this.euro.set(value / this.exchangeRate());
    }
  }

  // Méthode pour obtenir la valeur source actuelle
  getSourceValue(): number {
    return this.sourceCurrency() === 'EUR' ? this.euro() : this.dollar();
  }

  // Méthode pour obtenir la valeur convertie
  getConvertedValue(): number {
    return this.sourceCurrency() === 'EUR' ? this.dollar() : this.euro();
  }

  // Méthode pour mettre à jour depuis le champ converti
  updateConvertedAmount(value: number): void {
    if (this.sourceCurrency() === 'EUR') {
      // Si la source est EUR et on modifie le USD, on met à jour l'EUR
      this.updateEuroFromDollar(value);
    } else {
      // Si la source est USD et on modifie l'EUR, on met à jour le USD (via l'EUR)
      this.euro.set(value);
    }
  }

  // Méthode pour calculer
  calculate(): void {
    // Le total est déjà calculé automatiquement via computed
    // Cette méthode peut être utilisée pour déclencher d'autres actions si nécessaire
  }
}
