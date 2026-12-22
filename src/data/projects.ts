// Projects of the Q series — facts only from veon/client.json (B-F005…B-F017).
export type Status = "build" | "done" | "plan";
export type Kind = "kv" | "ap" | "of" | "kom";
export type District = "zal" | "fra" | "syh";

export interface Project {
  id: string;
  mark: string;          // giant decorative mark (rendered via ::after attr(data-v))
  named: boolean;        // true — own name instead of a Q number
  title: string;
  addr: string;
  district: District;
  status: Status;
  fact: string;
  img: string;
  big: number;           // widest 4:3 file width
  kinds: Kind[];
  forSale: boolean;      // shown in «Підбір»
}

export const statusText: Record<Status, string> = { build: "Будується", done: "Здано", plan: "У проєкті" };
export const districtText: Record<District, string> = { zal: "Залізничний р-н", fra: "Франківський р-н", syh: "Сихівський р-н" };
export const kindText: Record<Kind, string> = { kv: "Квартири", ap: "Апартаменти", of: "Офіси", kom: "Комерція" };

export const projects: Project[] = [
  { id: "plus", mark: "PLUS", named: true, title: "ЖК PLUS", addr: "вул. Стрийська, 286б", district: "fra", status: "build", fact: "Бізнес-клас, спільний проєкт КВОРУМ і партнерського забудовника SVOЇ: 95 квартир, 4 секції, підземний паркінг з ліфтом, укриття.", img: "plus", big: 640, kinds: ["kv"], forSale: true },
  { id: "perfect-2", mark: "Perfect II", named: true, title: "Quoroom Perfect II", addr: "вул. Перфецького, 6а", district: "fra", status: "build", fact: "Клубний будинок комфорт-класу: 23 квартири від 47,17 до 97 м².", img: "perfect2", big: 640, kinds: ["kv"], forSale: true },
  { id: "commerce", mark: "Commerce", named: true, title: "Quoroom Commerce", addr: "вул. Збиральна, 14", district: "zal", status: "build", fact: "Торгові (3776,57 м²), офісні (2772,62 м²) і складські (725,79 м²) приміщення.", img: "commerce", big: 960, kinds: ["of", "kom"], forSale: true },
  { id: "q-11", mark: "Q-11", named: false, title: "Q-11 «Quoroom Quest»", addr: "вул. Щирецька, 30", district: "zal", status: "build", fact: "Офісно-торговий центр на 6 поверхів: 6 нежитлових приміщень від 159,38 до 236,72 м².", img: "q11", big: 640, kinds: ["of", "kom"], forSale: true },
  { id: "q-10", mark: "Q-10", named: false, title: "Q-10 «Quoroom FLY»", addr: "вул. Щирецька, 33Б", district: "zal", status: "build", fact: "Багатофункціональний комплекс бізнес-класу на 8 поверхів: торгові площі, апартаменти, офіси.", img: "q10", big: 960, kinds: ["ap", "of", "kom"], forSale: true },
  { id: "q-8", mark: "Q-8", named: false, title: "Q-8 «Quoroom & GBG»", addr: "вул. Городоцька, 182", district: "zal", status: "plan", fact: "Багатофункціональний комплекс 4-6-8 поверхів: 159 апартаментів від 14 до 59 м² у I черзі.", img: "q8", big: 960, kinds: ["ap"], forSale: true },
  { id: "q-7", mark: "Q-7", named: false, title: "Q-7 «Quoroom Ice»", addr: "вул. Морозна, 29", district: "syh", status: "build", fact: "Будинок клубного типу на 7 поверхів: 22 квартири від 56,6 до 145,8 м².", img: "q7", big: 960, kinds: ["kv"], forSale: true },
  { id: "q-6", mark: "Q-6", named: false, title: "Q-6 «Quoroom Perfect»", addr: "вул. Перфецького, 6", district: "fra", status: "done", fact: "Комфорт-клас, 2 будинки: 130 квартир від 40 до 90 м², підземний паркінг на 62 місця.", img: "q6", big: 960, kinds: ["kv"], forSale: true },
  { id: "q-5", mark: "Q-5", named: false, title: "Q-5 «Quoroom Metropol»", addr: "вул. Щирецька, 36", district: "zal", status: "done", fact: "Офісний центр бізнес-класу на 8 поверхів, стелі 3,2 м.", img: "q5", big: 960, kinds: ["of"], forSale: true },
  { id: "q-4", mark: "Q-4", named: false, title: "Q-4 «Quoroom Avenue»", addr: "вул. Щирецька, 30", district: "zal", status: "done", fact: "Введено в експлуатацію 2023: 6 секцій на 6–8 поверхів, 209 квартир від 38 до 127 м², паркінг на 91 місце.", img: "q4", big: 960, kinds: ["kv"], forSale: true },
  { id: "q-3", mark: "Q-3", named: false, title: "Q-3 «Quoroom Alley»", addr: "8-й Скнилівський провулок, 6", district: "zal", status: "done", fact: "Житловий будинок, введений в експлуатацію.", img: "q3", big: 960, kinds: ["kv"], forSale: true },
  { id: "q-2", mark: "Q-2", named: false, title: "Q-2 «Quoroom Olimpik»", addr: "вул. Скнилівська, 65, 65а", district: "zal", status: "done", fact: "Будівництво завершене 2017: житловий будинок на 2 секції, 6 поверхів.", img: "q2", big: 661, kinds: ["kv"], forSale: true },
  { id: "q-1", mark: "Q-1", named: false, title: "Q-1 «Quoroom Aero»", addr: "вул. Скнилівська, 77а", district: "zal", status: "done", fact: "Перший об'єкт компанії: введено в експлуатацію 2015, усі квартири продані.", img: "q1", big: 814, kinds: ["kv"], forSale: false },
];

export const heroRow = ["plus", "perfect-2", "q-11", "q-10", "q-7", "q-4", "q-2"];
