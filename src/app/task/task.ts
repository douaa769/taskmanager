import { Component, Input,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class Task {
  @Input() tasktitle='Learn Angular';
  @Input() isdone=false;
  @Output() remove=new EventEmitter<void>()
  markasdone(){
    this.isdone=!this.isdone;
  }

  deleteTask(){
    this.remove.emit();

  }

}
