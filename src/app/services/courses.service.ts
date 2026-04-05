import {HttpClient, HttpContext} from "@angular/common/http";
import {inject, Injectable} from "@angular/core";
import {firstValueFrom} from "rxjs";
import {environment} from "../../environments/environment";
import {SkipLoading} from "../loading/skip-loading.component";
import {Course} from "../models/course.model";
import {GetCoursesResponse} from "../models/get-courses.response";


@Injectable({
  providedIn: "root"
})
export class CoursesService {
  private readonly _http = inject(HttpClient);
  env = environment;

  async loadAllCourses(): Promise<Course[]> {
    const courses$ = this._http.get<GetCoursesResponse>(`${this.env.apiRoot}/courses`);
    const response = await firstValueFrom(courses$)
    return response.courses;
  }

  async createCourse(course: Partial<Course>): Promise<Course> {
    const course$ = this._http.post<Course>(`${this.env.apiRoot}/courses`, course);
    return firstValueFrom(course$)
  }

  async saveCourse(courseId: string, changes: Partial<Course>): Promise<Course> {
    const course$ = this._http.put<Course>(`${this.env.apiRoot}/courses/${courseId}`, changes);
    return firstValueFrom(course$)
  }

  async deleteCourse(courseId: string) {
    const delete$ = this._http.delete(`${this.env.apiRoot}/courses/${courseId}`,
      {
        context: new HttpContext().set(SkipLoading, true)
      });
    return firstValueFrom(delete$)
  }

}
