import { Component, Input, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../../shared/types/movie';


@Component({
  selector: 'app-movie-item',
  imports: [CommonModule],
  templateUrl: './movie-item.html',
  styleUrl: './movie-item.scss',
})
export class MovieItem {

  @Output() onSelectMovie: EventEmitter<string> = new EventEmitter();

  @Input('movie') item: Movie | undefined;

  selectMovie() {
    this.onSelectMovie.emit(this.item?.title);
  }

}
