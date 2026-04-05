import {Component, computed, effect, inject, Injector, signal} from '@angular/core';
import {openEditCourseDialog} from "../edit-course-dialog/edit-course-dialog.component";
import {LoadingService} from "../loading/loading.service";
import {CoursesServiceWithFetch} from "../services/courses-fetch.service";
import {CoursesService} from "../services/courses.service";
import {Course, sortCoursesBySeqNo} from "../models/course.model";
import {MatTab, MatTabGroup} from "@angular/material/tabs";
import {CoursesCardListComponent} from "../courses-card-list/courses-card-list.component";
import {MatDialog} from "@angular/material/dialog";
import {MessagesService} from "../messages/messages.service";
import {MessageSeverity} from "../models/message.model";
import {catchError, from, throwError} from "rxjs";
import {toObservable, toSignal, outputToObservable, outputFromObservable} from "@angular/core/rxjs-interop";

@Component({
    selector: 'home',
    imports: [
        MatTabGroup,
        MatTab,
        CoursesCardListComponent
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent {
  private readonly _courseService = inject(CoursesService);
  private readonly _messagesService = inject(MessagesService);
  dialog = inject(MatDialog)
  private readonly _courses = signal<Course[]>([])

  public readonly beginnerCourses = computed(() => {
    const courses = this._courses();
    return courses.filter(course => course.category === "BEGINNER")
  })

  public readonly advancedCourses = computed(() => {
    const courses = this._courses();
    return courses.filter(course => course.category === "ADVANCED")
  })

  constructor() {
    effect(() => {
      console.log("beginner:", this.beginnerCourses());
      console.log("advanced", this.advancedCourses());
    });

    this.loadCourses()
      .then(() => console.log("courses:", this._courses()))
  }

  async loadCourses() {
    try {
      const courses = await this._courseService.loadAllCourses();
      this._courses.set(courses.sort(sortCoursesBySeqNo));
      this._messagesService.showMessage('Courses loaded successfully', 'success');
    } catch (error) {
      this._messagesService.showMessage('Error loading courses', 'error');

    }
  }

  protected onCourseUpdated(updatedCourse: Course) {
    const courses = this._courses();
    const newCourses = courses.map(course =>
      course.id === updatedCourse.id ? updatedCourse : course
    )

    this._courses.set(newCourses)
  }

  protected async onCourseDeleted(courseId :string) {
    try {
      await this._courseService.deleteCourse(courseId);
      const courses = this._courses();
      const newCourses = courses.filter(course => course.id !== courseId);
      this._courses.set(newCourses);
      this._messagesService.showMessage(`Course ${courseId} deleted successfully`, 'success');
    } catch (err){
      console.error(err);
      this._messagesService.showMessage(`Error deleting course ${courseId}`, 'error');
    }
  }

  protected async onAddCourse() {
    const newCourse = await openEditCourseDialog(this.dialog, {
      mode: 'create',
      title: 'Create New Course'
    })

    if (!newCourse) {
      return;
    }

    this._courses.update(courses => [...courses, newCourse]);
  }
}
