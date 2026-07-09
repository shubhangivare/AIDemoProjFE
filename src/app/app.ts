import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LlmService } from './service/llm.service';
import { forkJoin } from 'rxjs';

interface LLMCard {
  id: number;
  title: string;
  borderColor: string;
  response: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('spring-ai-demo');
  prompt = signal('');
  private llmService = inject(LlmService);


  loading = signal(false);

  llmCards = signal<LLMCard[]>([
    {
      id: 1,
      title: 'Gemini',
      borderColor: '#2ecc71',
      response: ''
    },
    {
      id: 2,
      title: 'Anthropic (Claude)',
      borderColor: '#9b59b6',
      response: ''
    },
    {
      id: 3,
      title: 'Ollama (Gemma 2)',
      borderColor: '#e67e22',
      response: ''
    }
  ]);

  compareModels() {
    console.log('called');
    if (!this.prompt().trim()) {
      return;
    }

    this.loading.set(true);

    forkJoin({
      openai: this.llmService.getResponse('ollama', this.prompt()),
      gemini: this.llmService.getResponse('gemini', this.prompt())
    }).subscribe({

      next: (result) => {

        this.llmCards.update(cards => {
          cards[0].response = result.gemini;
          cards[2].response = result.openai;

          return [...cards];
        });

        this.loading.set(false);

      },

      error: (err) => {

        console.error(err);

        this.loading.set(false);

      }

    });

  }
}