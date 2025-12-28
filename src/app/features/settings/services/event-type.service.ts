import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EventType } from '../models/event-type.model';

@Injectable({
  providedIn: 'root'
})
export class EventTypeService {
  private apiUrl = 'http://localhost:3000/api/settings/event-types';

  constructor(private http: HttpClient) {}

  getEventTypes(): Observable<EventType[]> {
    return this.http.get<EventType[]>(this.apiUrl);
  }

  getEventType(id: string): Observable<EventType> {
    return this.http.get<EventType>(`${this.apiUrl}/${id}`);
  }

  createEventType(eventType: EventType): Observable<EventType> {
    return this.http.post<EventType>(this.apiUrl, eventType);
  }

  updateEventType(id: string, eventType: EventType): Observable<EventType> {
    return this.http.put<EventType>(`${this.apiUrl}/${id}`, eventType);
  }

  deleteEventType(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
