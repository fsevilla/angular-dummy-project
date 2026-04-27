import { Injectable } from '@angular/core';
import { Movie } from '../types/movie';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MovieService {

  url: string = 'https://jsonplaceholder.typicode.com/posts';

  private movies: Movie[] = [
    { title: 'Pelicula 1' },
    { title: 'Pelicula 2' }
  ]

  constructor(private httpClient: HttpClient) {}

  getMovies(): Observable<Movie[]> {
    return this.httpClient.get<Movie[]>(this.url);
  }

}
