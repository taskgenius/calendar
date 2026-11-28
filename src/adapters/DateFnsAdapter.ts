import type { DateAdapter, TimeUnit } from "../types";

type DateFnsDate = Date;

/**
 * The date-fns functions this adapter calls, typed structurally so date-fns
 * stays an optional peer dependency (nothing is imported or bundled).
 * Pass the date-fns module itself: `new DateFnsAdapter(dateFns)`.
 */
export interface DateFnsFunctions {
  parseISO(dateStr: string): Date;
  parse(dateStr: string, formatStr: string, referenceDate: Date): Date;
  format(date: Date, formatStr: string): string;

  getYear(date: Date): number;
  getMonth(date: Date): number;
  getDate(date: Date): number;
  getDay(date: Date): number;
  getHours(date: Date): number;
  getMinutes(date: Date): number;
  setHours(date: Date, hours: number): Date;
  setMinutes(date: Date, minutes: number): Date;

  addYears(date: Date, amount: number): Date;
  addMonths(date: Date, amount: number): Date;
  addWeeks(date: Date, amount: number): Date;
  addDays(date: Date, amount: number): Date;
  addHours(date: Date, amount: number): Date;
  addMinutes(date: Date, amount: number): Date;

  differenceInYears(dateLeft: Date, dateRight: Date): number;
  differenceInMonths(dateLeft: Date, dateRight: Date): number;
  differenceInWeeks(dateLeft: Date, dateRight: Date): number;
  differenceInDays(dateLeft: Date, dateRight: Date): number;
  differenceInHours(dateLeft: Date, dateRight: Date): number;
  differenceInMinutes(dateLeft: Date, dateRight: Date): number;

  startOfYear(date: Date): Date;
  startOfMonth(date: Date): Date;
  startOfWeek(date: Date): Date;
  startOfDay(date: Date): Date;
  startOfHour(date: Date): Date;
  startOfMinute(date: Date): Date;
  endOfYear(date: Date): Date;
  endOfMonth(date: Date): Date;
  endOfWeek(date: Date): Date;
  endOfDay(date: Date): Date;
  endOfHour(date: Date): Date;
  endOfMinute(date: Date): Date;

  isBefore(date: Date, dateToCompare: Date): boolean;
  isAfter(date: Date, dateToCompare: Date): boolean;
  isEqual(dateLeft: Date, dateRight: Date): boolean;
}

type DateFns = DateFnsFunctions;

/**
 * date-fns adapter implementation
 * Requires date-fns to be installed as a peer dependency
 */
export class DateFnsAdapter implements DateAdapter<DateFnsDate> {
  private fns: DateFns;

  constructor(dateFns: DateFns) {
    this.fns = dateFns;
  }

  // =============================================================================
  // Creation
  // =============================================================================

  create(date?: string | Date): Date {
    if (!date) return new Date();
    if (date instanceof Date) return new Date(date);
    return this.fns.parseISO(date);
  }

  parse(dateStr: string, formatStr?: string): Date {
    if (!formatStr) {
      // Default to ISO format
      return this.fns.parseISO(dateStr);
    }
    return this.fns.parse(dateStr, formatStr, new Date());
  }

  format(date: Date, formatStr: string): string {
    // Convert legacy Day.js tokens to unicode tokens for date-fns compatibility
    // YYYY → yyyy, DD → dd, D → d
    // date-fns v3+ uses unicode tokens and will warn/error on YYYY/DD (protected tokens in v4)
    const unicodeFormat = formatStr
      .replace(/YYYY/g, "yyyy")
      .replace(/DD/g, "dd")
      .replace(/\bD\b/g, "d");

    return this.fns.format(date, unicodeFormat);
  }

  // =============================================================================
  // Getters
  // =============================================================================

  year(date: Date): number {
    return this.fns.getYear(date);
  }

  month(date: Date): number {
    return this.fns.getMonth(date);
  }

  date(date: Date): number {
    return this.fns.getDate(date);
  }

  day(date: Date): number {
    return this.fns.getDay(date);
  }

  hour(date: Date): number {
    return this.fns.getHours(date);
  }

  minute(date: Date): number {
    return this.fns.getMinutes(date);
  }

  // =============================================================================
  // Setters
  // =============================================================================

  setHour(date: Date, hour: number): Date {
    return this.fns.setHours(date, hour);
  }

  setMinute(date: Date, minute: number): Date {
    return this.fns.setMinutes(date, minute);
  }

  // =============================================================================
  // Calculations
  // =============================================================================

  add(date: Date, amount: number, unit: TimeUnit): Date {
    switch (unit) {
      case "year":
        return this.fns.addYears(date, amount);
      case "month":
        return this.fns.addMonths(date, amount);
      case "week":
        return this.fns.addWeeks(date, amount);
      case "day":
        return this.fns.addDays(date, amount);
      case "hour":
        return this.fns.addHours(date, amount);
      case "minute":
        return this.fns.addMinutes(date, amount);
      default:
        return date;
    }
  }

  diff(date1: Date, date2: Date, unit: TimeUnit): number {
    switch (unit) {
      case "year":
        return this.fns.differenceInYears(date1, date2);
      case "month":
        return this.fns.differenceInMonths(date1, date2);
      case "week":
        return this.fns.differenceInWeeks(date1, date2);
      case "day":
        return this.fns.differenceInDays(date1, date2);
      case "hour":
        return this.fns.differenceInHours(date1, date2);
      case "minute":
        return this.fns.differenceInMinutes(date1, date2);
      default:
        return 0;
    }
  }

  // =============================================================================
  // Boundaries
  // =============================================================================

  startOf(date: Date, unit: TimeUnit): Date {
    switch (unit) {
      case "year":
        return this.fns.startOfYear(date);
      case "month":
        return this.fns.startOfMonth(date);
      case "week":
        return this.fns.startOfWeek(date);
      case "day":
        return this.fns.startOfDay(date);
      case "hour":
        return this.fns.startOfHour(date);
      case "minute":
        return this.fns.startOfMinute(date);
      default:
        return date;
    }
  }

  endOf(date: Date, unit: TimeUnit): Date {
    switch (unit) {
      case "year":
        return this.fns.endOfYear(date);
      case "month":
        return this.fns.endOfMonth(date);
      case "week":
        return this.fns.endOfWeek(date);
      case "day":
        return this.fns.endOfDay(date);
      case "hour":
        return this.fns.endOfHour(date);
      case "minute":
        return this.fns.endOfMinute(date);
      default:
        return date;
    }
  }

  // =============================================================================
  // Comparisons
  // =============================================================================

  isBefore(date1: Date, date2: Date, unit?: TimeUnit): boolean {
    if (!unit) return this.fns.isBefore(date1, date2);
    return this.fns.isBefore(
      this.startOf(date1, unit),
      this.startOf(date2, unit),
    );
  }

  isAfter(date1: Date, date2: Date, unit?: TimeUnit): boolean {
    if (!unit) return this.fns.isAfter(date1, date2);
    return this.fns.isAfter(
      this.startOf(date1, unit),
      this.startOf(date2, unit),
    );
  }

  isSame(date1: Date, date2: Date, unit?: TimeUnit): boolean {
    if (!unit) return this.fns.isEqual(date1, date2);
    return this.fns.isEqual(
      this.startOf(date1, unit),
      this.startOf(date2, unit),
    );
  }
}
