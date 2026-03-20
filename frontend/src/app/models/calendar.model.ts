import { Reunion } from "./reunion.model";

export interface CalendarDay {
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    reuniones: Reunion[];
}