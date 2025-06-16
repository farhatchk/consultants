import Holidays from "date-holidays";
import { isSameDay } from "date-fns";

const hd = new Holidays(process.env.NEXT_PUBLIC_COUNTRY_CODE || "US");

export interface Holiday {
  date: Date;
  name: string;
  type: string;
}

export const getHolidays = (year: number): Holiday[] => {
  const holidays = hd.getHolidays(year);
  return holidays.map((holiday) => ({
    date: new Date(holiday.date),
    name: holiday.name,
    type: holiday.type,
  }));
};

export const isHoliday = (date: Date): Holiday | null => {
  const year = date.getFullYear();
  const holidays = getHolidays(year);
  const holiday = holidays.find((h) => isSameDay(h.date, date));
  return holiday || null;
};

export const isWeekend = (date: Date): boolean => {
  return date.getDay() === 0 || date.getDay() === 6;
};
