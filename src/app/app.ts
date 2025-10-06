// 🦆 RubberDuck Studio Frontend
// Objetivo: interfaz Angular que permita escribir prompts,
// seleccionar modo reflexivo y mostrar la respuesta del "Duck"
// conectándose al backend Node.js (local o cloud).

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import axios from 'axios';

interface DuckMessage {
  role: 'user' | 'duck';
  text: string;
  mode?: string;
  timestamp?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="app-container">
    <header>
      <h1>🦆 RubberDuck Studio</h1>
      <select [(ngModel)]="mode">
        <option *ngFor="let m of modes" [value]="m">{{ m }}</option>
      </select>
      <button (click)="clear()">🧹 Limpiar</button>
    </header>

    <section class="terminal" #scrollContainer>
      <div *ngFor="let msg of messages" [class.user]="msg.role==='user'" [class.duck]="msg.role==='duck'">
        <span class="role">{{ msg.role === 'user' ? '🧑‍💻' : '🦆' }}</span>
        <p>{{ msg.text }}</p>
      </div>
    </section>

    <footer>
      <textarea [(ngModel)]="input" placeholder="Háblale al pato..." (keydown.enter)="reflect($any($event))"></textarea>
      <button (click)="reflect()">Reflexionar</button>
    </footer>
  </div>
  `,
  styles: [`
    :host {
      font-family: 'JetBrains Mono', monospace;
      display: block;
      background-color: #0e1111;
      color: #e0e0e0;
      height: 100vh;
    }
    .app-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 1rem;
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: .5rem;
    }
    h1 { color: #4FC3F7; font-size: 1.2rem; }
    select, button {
      background: #1e1e1e;
      color: #fff;
      border: 1px solid #333;
      padding: .3rem .6rem;
      border-radius: 4px;
    }
    .terminal {
      flex: 1;
      overflow-y: auto;
      background: #151515;
      padding: 1rem;
      border-radius: 6px;
      margin-bottom: .5rem;
    }
    .terminal div {
      margin: .4rem 0;
      line-height: 1.4;
    }
    .terminal .user p { color: #FFD54F; }
    .terminal .duck p { color: #81C784; }
    textarea {
      flex: 1;
      background: #1e1e1e;
      border: none;
      color: #fff;
      padding: .6rem;
      border-radius: 4px;
      resize: none;
      height: 50px;
      width: 100%;
      font-family: inherit;
    }
    footer {
      display: flex;
      gap: .5rem;
    }
    button:hover { background: #2c2c2c; }
  `]
})
export class App implements OnInit {
  input = '';
  mode = 'Focus';
  modes = ['Focus', 'Debug', 'Mentor', 'Zen'];
  messages: DuckMessage[] = [];

  async reflect(event?: KeyboardEvent) {
    // If called from keydown.enter, prevent default and check if Shift is pressed
    if (event) {
      if (event.shiftKey) {
        return; // Allow Shift+Enter for new lines
      }
      event.preventDefault();
    }

    if (!this.input.trim()) return;

    const userMsg: DuckMessage = {
      role: 'user',
      text: this.input,
      mode: this.mode,
      timestamp: new Date().toISOString()
    };
    this.messages.push(userMsg);
    this.save();

    const payload = { prompt: this.input, mode: this.mode };
    this.input = '';

    try {
      const res = await axios.post('http://localhost:8080/api/duck/reflect', payload);
      const duckMsg: DuckMessage = {
        role: 'duck',
        text: res.data.responseText || '(el pato reflexiona en silencio...)',
        mode: this.mode,
        timestamp: new Date().toISOString()
      };
      this.messages.push(duckMsg);
      this.save();
    } catch (err: any) {
      this.messages.push({
        role: 'duck',
        text: '⚠️ Error al conectar con el backend',
        mode: this.mode
      });
    }
  }

  clear() {
    this.messages = [];
    localStorage.removeItem('duck_messages');
  }

  save() {
    localStorage.setItem('duck_messages', JSON.stringify(this.messages.slice(-10)));
  }

  ngOnInit() {
    const stored = localStorage.getItem('duck_messages');
    if (stored) this.messages = JSON.parse(stored);
  }
}
