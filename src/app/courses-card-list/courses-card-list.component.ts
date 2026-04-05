import {Component, inject, input, output} from '@angular/core';
import {RouterLink} from "@angular/router";
import {openEditCourseDialog} from "../edit-course-dialog/edit-course-dialog.component";
import {Course} from "../models/course.model";
import {MatDialog} from "@angular/material/dialog";
import {CoursesService} from "../services/courses.service";

@Component({
    selector: 'courses-card-list',
    imports: [
        RouterLink
    ],
    templateUrl: './courses-card-list.component.html',
    styleUrl: './courses-card-list.component.scss'
})
export class CoursesCardListComponent {
  courses = input.required<Course[]>()
  courseUpdated = output<Course>()
  courseDeleted = output<string>()

  dialog = inject(MatDialog)

  protected async onEditCourse(course: Course) {
    const newCourse = await openEditCourseDialog(this.dialog, {
      mode: 'update',
      title: `Edit Course`,
      course: course
    })

    this.courseUpdated.emit(newCourse)
  }

  protected async onDelete(course: Course) {
    this.courseDeleted.emit(course.id)
  }
}
