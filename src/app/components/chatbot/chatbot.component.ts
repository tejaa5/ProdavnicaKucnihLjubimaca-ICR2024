import { Component } from '@angular/core';

@Component({
  selector: 'app-chatbot',
  standalone: false,
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent {

    isOpen = false;
  userInput = '';
  messages: { text: string, sender: 'user' | 'bot' }[] = [];

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (this.userInput.trim()) {
      this.messages.push({ text: this.userInput, sender: 'user' });
      const userMessage = this.userInput;
      this.userInput = '';

     
      setTimeout(() => {
        this.messages.push({ text: `You said: ${userMessage}`, sender: 'bot' });
      }, 500);
    }
  }

}

