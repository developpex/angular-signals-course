import {Injectable, signal} from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class LoadingService {
  private _loadingSignal = signal(false)
  public readonly loading = this._loadingSignal.asReadonly()

  loadingOn() {
    this._loadingSignal.set(true);
  }

  loadingOff() {
    this._loadingSignal.set(false);
  }
}
