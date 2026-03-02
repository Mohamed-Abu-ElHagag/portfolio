import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProjectService } from '../../../services/project.service'; // استخدم الـ Service بتاعتك
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css',
})
export class CreateComponent {
  projectForm!: FormGroup;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private serv: ProjectService
  ) {
    this.createForm();
  }

  createForm() {
    this.projectForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      tech: ['', [Validators.required]], // غيرنا category بـ tech
      img: ['assets/imgs/default.png', [Validators.required]],
      githubLink: [''],
      liveLink: [''],
    });
  }

  onCreate() {
    // استخدمنا ميثود create اللي في الـ Generic Service بتاعتك
    this.serv.create(this.projectForm.value).subscribe((data: any) => {
      this.router.navigateByUrl('admin/lp');
    });
  }
}