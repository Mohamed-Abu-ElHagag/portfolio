import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../../services/project.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // مهم جداً للـ Standalone
import { IProject } from '../../model/portfolio.model';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterLink], // شيلنا الـ CurrencyPipe وضفنا الـ Common
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent implements OnInit {
  // استخدام الموديل بدل any عشان الـ Type Safety
  allData!: IProject[] ;

  constructor(private serv: ProjectService) {}

  ngOnInit(): void {
    this.get();
  }

  get() {
    this.serv.get().subscribe((data: any) => {
      this.allData = data;
    });
  }

  deleteItem(id: number | string) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.serv.deleteItem(id).subscribe(() => {
        // بعد الحذف بننادي الـ get تاني عشان نحدث الجدول
        this.get();
      });
    }
  }
}