import { Injectable } from '@angular/core';
import { ApiFunctionService } from './api-function.service';
import { HttpClient } from '@angular/common/http';
import { IProject } from '../admin/model/portfolio.model';


@Injectable({
  providedIn: 'root',
})
export class ProjectService extends ApiFunctionService<IProject> {
  constructor(public override http: HttpClient) {
    super('http://localhost:5000/api/projects', http);
  }
}
