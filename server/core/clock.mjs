// Temps en millisecondes depuis 1970, montrés à l'heure de Paris.
import { TIMEZONE } from '../config.mjs';

export const SECOND = 1000, MINUTE = 60 * SECOND, HOUR = 60 * MINUTE, DAY = 24 * HOUR;
const DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** Les tests remplacent cette fonction. */
export const clock = { now: () => Date.now() };
export const now = () => clock.now();

const format = new Intl.DateTimeFormat('en-GB', {
	timeZone: TIMEZONE, hourCycle: 'h23',
	year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
});
/** { year, month (1 à 12), day, hour, minute, second, wall : les mêmes nombres lus comme une heure universelle } */
export function local(time) {
	const parts = Object.fromEntries(format.formatToParts(time).map(({ type, value }) => [type, Number(value)]));
	parts.wall = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
	return parts;
}
/** Moment où les horloges de Paris montrent cette heure. */
export function fromLocal(year, month, day, hour = 0, minute = 0, second = 0) {
	const wall = Date.UTC(year, month - 1, day, hour, minute, second);
	const guess = wall - (local(wall).wall - wall);
	return wall - (local(guess).wall - guess);
}

const pad = n => String(n).padStart(2, '0');
/** « 2026-01-10 » */
export function dayOf(time) {
	const { year, month, day } = local(time);
	return `${year}-${pad(month)}-${pad(day)}`;
}
export const today = () => dayOf(now());
/** « 12:05 » */
export function hourOf(time) {
	const { hour, minute } = local(time);
	return `${pad(hour)}:${pad(minute)}`;
}
/** « 2026-01-10T12:05:00+01:00 » */
export function toIso(time) {
	const { wall, hour, minute, second } = local(time);
	const offset = Math.round((wall - Math.floor(time / 1000) * 1000) / MINUTE);
	const sign = offset < 0 ? '-' : '+', size = Math.abs(offset);
	return `${dayOf(time)}T${pad(hour)}:${pad(minute)}:${pad(second)}${sign}${pad(Math.floor(size / 60))}:${pad(size % 60)}`;
}

const calendarDay = ({ year, month, day }) => Math.round(Date.UTC(year, month - 1, day) / DAY);
const daysAgo = date => calendarDay(local(now())) - calendarDay(date);
const weekday = date => DAYS[new Date(date.wall).getUTCDay()];
const capital = word => word[0].toUpperCase() + word.slice(1);

function recentDay(date) {
	const days = daysAgo(date);
	if (days <= 0) return "Aujourd'hui";
	if (days === 1) return 'Hier';
	return days < 7 ? capital(weekday(date)) : null;
}
function writtenDay(date) {
	const day = `${date.day} ${MONTHS[date.month - 1]}`;
	return date.year === local(now()).year ? day : `${day} ${date.year}`;
}

/** « Le lundi 21 avril 2014, à 17:47:53 » */
export function fullDate(time) {
	const date = local(time);
	return `Le ${weekday(date)} ${date.day} ${MONTHS[date.month - 1]} ${date.year}, à ${pad(date.hour)}:${pad(date.minute)}:${pad(date.second)}`;
}
/** « Hier à 15:04 » ou « 21 avril 2014 » */
export function shortDate(time) {
	const date = local(time), day = recentDay(date);
	return day === null ? writtenDay(date) : `${day} à ${pad(date.hour)}:${pad(date.minute)}`;
}
/** « Hier » ou « Le 21 avril 2014 » */
export function dayName(time) {
	const date = local(time);
	return recentDay(date) ?? `Le ${writtenDay(date)}`;
}
/** Mois entiers entre deux heures locales. */
function monthsBetween(from, to) {
	const months = (to.year - from.year) * 12 + to.month - from.month;
	const inMonth = date => date.wall - Date.UTC(date.year, date.month - 1);
	return inMonth(to) < inMonth(from) ? months - 1 : months;
}
/** « 12 jour(s) » ou « 187 mois » */
export function elapsed(time) {
	const date = local(time), days = daysAgo(date);
	if (days < 1) return `${Math.max(0, Math.floor((now() - time) / HOUR))} heure(s)`;
	if (days <= 7) return `${days} jour(s)`;
	const months = monthsBetween(date, local(now()));
	return months < 1 ? `${Math.floor(days / 7)} semaine(s)` : `${months} mois`;
}
/** « 03:25 » */
export const duration = ms => `${pad(Math.floor(ms / MINUTE))}:${pad(Math.floor(ms / SECOND) % 60)}`;
/** Âge de qui est né ce jour, comme « 1990-05-21 ». */
export function age(birthday) {
	const [year, month, day] = birthday.split('-').map(Number);
	return Math.floor(monthsBetween({ year, month, day, wall: Date.UTC(year, month - 1, day) }, local(now())) / 12);
}
