import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Arrangement {
  name: string;
  occasion: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly arrangements: Arrangement[] = [
    {
      name: 'Mesa de ceremonia',
      occasion: 'Bodas íntimas',
      description: 'Composiciones suaves para mesas, arcos y rincones con intención.',
      image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=85'
    },
    {
      name: 'Flor de temporada',
      occasion: 'Celebraciones',
      description: 'Color y textura seleccionados para acompañar cumpleaños y aniversarios.',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85'
    },
    {
      name: 'Ramo editorial',
      occasion: 'Regalos especiales',
      description: 'Una pieza escultórica, envuelta a mano y pensada para sorprender.',
      image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1000&q=85'
    }
  ];
}
