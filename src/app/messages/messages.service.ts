import {Injectable, signal} from "@angular/core";
import {Message, MessageSeverity} from "../models/message.model";


@Injectable({
  providedIn: 'root'
})
export class MessagesService {
  private _messageSignal = signal<Message | null>(null)
  public readonly message = this._messageSignal.asReadonly()

  showMessage(text: string, severity: MessageSeverity) {
    this._messageSignal.set({
      severity: severity,
      text: text,
    })
  }

  clear(){
    this._messageSignal.set(null)
  }
}
