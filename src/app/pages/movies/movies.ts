import { Component, OnInit, signal } from '@angular/core';
import { Movie } from '../../shared/types/movie';
import { CommonModule } from '@angular/common';
import { MovieItem } from './movie-item/movie-item';
import { MovieService } from '../../shared/services/movie';


@Component({
  selector: 'app-movies',
  imports: [CommonModule, MovieItem],
  templateUrl: './movies.html',
  styleUrl: './movies.scss',
})
export class Movies implements OnInit {
  movies = signal<Movie[]>([]);

  constructor(private movieService: MovieService) {
  }

  ngOnInit(): void {
    this.getMovies();
  }

  getMovies() {
    this.movieService.getMovies().subscribe(response => {
      this.movies.set(response);
    });
  }


  createMovie(titleInput: HTMLInputElement, e: MouseEvent) {
    console.log('Evento click: ', e);
    titleInput.value = '';
  }

  doOnSelectMovie(title: string) {
    alert('Seleccionaste la pelicula: ' + title)
  }
  
}
