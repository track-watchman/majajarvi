import type { Language } from "./siteContent";

export type LocalizedText = Record<Language, string>;

export interface NewsItem {
  date: string;
  title: LocalizedText;
  summary: LocalizedText;
  sourceUrl?: string;
}

export interface CalendarEntry {
  date: string;
  endDate?: string;
  status: "confirmed" | "estimate" | "unlikely";
  title: LocalizedText;
  note?: LocalizedText;
  sourceUrl?: string;
}

export interface Observation {
  date: string;
  title: LocalizedText;
  summary: LocalizedText;
  sourceUrl?: string;
}

export const newsItems: NewsItem[] = [
  {
    date: "2026-12-15",
    title: {
      fi: "Toyotan uusi teknologiakeskus Jyväskylässä",
      en: "Toyota's new technology centre in Jyväskylä"
    },
    summary: {
      fi: "iMagazine käsittelee TGR-WRT:n Majajärven keskusta ja testialueen suunniteltua käyttöönottoa.",
      en: "iMagazine reports on TGR-WRT's Majajärvi centre and the planned opening of its test area."
    },
    sourceUrl: "https://imagazine.pl/2026/12/15/toyota-nowe-centrum-techniczne-tgr-wrt-jyvaskyla-finlandia/"
  },
  {
    date: "2026-11-02",
    title: {
      fi: "Majajärven teknologiakeskuksen peruskivi muurattiin",
      en: "Foundation stone laid for the Majajärvi technology centre"
    },
    summary: {
      fi: "Keskisuomalainen uutisoi teknologiakeskuksen peruskiven muuraustilaisuudesta.",
      en: "Keskisuomalainen reports on the foundation-stone ceremony for the technology centre."
    },
    sourceUrl: "https://news.google.com/rss/articles/CBMiUEFVX3lxTE5rdkZCVVlfZk9uWHdIY3dZaC1tZ05TaW1Ob1AwWWVIcVN4eWVmTDZONXVESUNNYldWVHhad09ZcUNsT2MzZ1B6Z010eElMM3I3?oc=5"
  },
  {
    date: "2026-09-29",
    title: {
      fi: "Teknologiakeskukseen suunnitellaan museota ja ravintolaa",
      en: "Museum and restaurant planned for the technology centre"
    },
    summary: {
      fi: "Suur-Jyväskylän Lehti kertoo teknologiakeskuksen suunnitelluista palveluista.",
      en: "Suur-Jyväskylän Lehti reports on planned facilities at the technology centre."
    },
    sourceUrl: "https://news.google.com/rss/articles/CBMiT0FVX3lxTE9UX2FtTmFhLUhwTGNJbDFud0hPRXdWWlNmOE83MUJZWk1HenJFa3hleXRFdnItSEVfUE11VG5DSVRTQ0xZZ3l5ZGM1Z0hSYU0?oc=5"
  },
  {
    date: "2026-09-26",
    title: {
      fi: "Toyotan teknologiakeskushanke etenee Jyväskylässä",
      en: "Toyota's technology centre project advances in Jyväskylä"
    },
    summary: {
      fi: "Ylen katsaus kertoo hankkeen etenemisestä sekä testialueen ja tukirakennuksen tilanteesta.",
      en: "Yle reviews the project's progress and reports on the status of the test area and support building."
    },
    sourceUrl: "https://yle.fi/a/74-20247775"
  },
  {
    date: "2026-08-16",
    title: {
      fi: "Toyotan Majajärven-hanke esittelyssä",
      en: "Toyota's Majajärvi project in focus"
    },
    summary: {
      fi: "Keskisuomalainen esittelee Majajärvelle suunniteltua testirataa ja teknologiakeskusta.",
      en: "Keskisuomalainen outlines the planned test track and technology centre at Majajärvi."
    },
    sourceUrl: "https://news.google.com/rss/articles/CBMiUEFVX3lxTE1ueTkyZW5mWXkxTUNoSjFSWXBuakpEQUNwU3d3bWtyXzQ1NW00bkxydXRLVF8xR29QWkIwNWpaZHd3dVY0cmp3WjFFMkJHYVNi?oc=5"
  }
];
const wrcScheduleNote: LocalizedText = {
  fi: "WRC:n viralliset osakilpailupäivät. Mahdollinen yhteys Majajärven testiradan toimintaan on vain arvio, ei vahvistus.",
  en: "Official WRC round dates. Any connection to activity at the Majajärvi test track is only an estimate, not a confirmation."
};

const wrcCalendarUrl = "https://www.wrc.com/en/calendar";

export const calendarEntries: CalendarEntry[] = [
  {
    date: "2027-01-11",
    endDate: "2027-01-17",
    status: "confirmed",
    title: {
      fi: "Todennäköinen ajojen aloitusviikko",
      en: "Likely start week for test runs"
    },
    note: {
      fi: "Keskisuomalaisen mukaan testirata otetaan käyttöön tammikuun alkupuolella, ja TGR-WRT:n projektipäällikkö arvioi ajojen alkavan todennäköisesti viikolla 2. Tämä on ennakkoarvio, ei vahvistus päivittäisistä ajoista.",
      en: "Keskisuomalainen reports that the test track is expected to open in early January, and the TGR-WRT project manager says driving will probably begin in week 2. This is a forecast, not confirmation of daily activity."
    },
    sourceUrl: "https://www.instagram.com/share/F9RLbF_w5"
  },
  { date: "2027-01-21", endDate: "2027-01-24", status: "estimate", title: { fi: "Rallye Monte-Carlo (WRC)", en: "Rallye Monte-Carlo (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-02-18", endDate: "2027-02-21", status: "estimate", title: { fi: "Rally Sweden (WRC)", en: "Rally Sweden (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-03-18", endDate: "2027-03-21", status: "estimate", title: { fi: "Safari Rally Kenya (WRC)", en: "Safari Rally Kenya (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-04-08", endDate: "2027-04-11", status: "estimate", title: { fi: "Croatia Rally (WRC)", en: "Croatia Rally (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-05-06", endDate: "2027-05-09", status: "estimate", title: { fi: "Rally Islas Canarias (WRC)", en: "Rally Islas Canarias (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-06-03", endDate: "2027-06-06", status: "estimate", title: { fi: "FORUM8 Rally Japan (WRC)", en: "FORUM8 Rally Japan (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-06-24", endDate: "2027-06-27", status: "estimate", title: { fi: "EKO Acropolis Rally Greece (WRC)", en: "EKO Acropolis Rally Greece (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-07-08", endDate: "2027-07-11", status: "estimate", title: { fi: "Rally d'Italia (WRC)", en: "Rally d'Italia (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-07-22", endDate: "2027-07-25", status: "estimate", title: { fi: "Delfi Rally Estonia (WRC)", en: "Delfi Rally Estonia (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-07-29", endDate: "2027-08-01", status: "estimate", title: { fi: "Secto Rally Finland (WRC)", en: "Secto Rally Finland (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-08-26", endDate: "2027-08-29", status: "estimate", title: { fi: "Hankook Rally US (WRC)", en: "Hankook Rally US (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-09-30", endDate: "2027-10-03", status: "estimate", title: { fi: "Rally Scotland (WRC)", en: "Rally Scotland (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-10-21", endDate: "2027-10-24", status: "estimate", title: { fi: "Rally del Paraguay (WRC)", en: "Rally del Paraguay (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-11-04", endDate: "2027-11-07", status: "estimate", title: { fi: "Rally Chile Biobío (WRC)", en: "Rally Chile Biobío (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl },
  { date: "2027-11-24", endDate: "2027-11-27", status: "estimate", title: { fi: "Rally Saudi Arabia (WRC)", en: "Rally Saudi Arabia (WRC)" }, note: wrcScheduleNote, sourceUrl: wrcCalendarUrl }
];
export const observations: Observation[] = [
  {
    date: "2026-12-15",
    title: {
      fi: "Julkinen raportti teknologiakeskuksen rakentamisesta",
      en: "Public report on the technology centre's construction"
    },
    summary: {
      fi: "iMagazinen raportin mukaan keskuksen rakentaminen alkoi elokuussa 2026. Testialueen käyttöönottoa ennakoidaan tammikuulle 2027.",
      en: "According to iMagazine, construction of the centre began in August 2026. The test area is expected to open in January 2027."
    },
    sourceUrl: "https://imagazine.pl/2026/12/15/toyota-nowe-centrum-techniczne-tgr-wrt-jyvaskyla-finlandia/"
  },
  {
    date: "2026-09-26",
    title: {
      fi: "Yle raportoi testialueen ja tukirakennuksen tilanteesta",
      en: "Yle reports on the test area and support building"
    },
    summary: {
      fi: "Ylen mukaan testialue oli valmis ja huolto- ja tukirakennuksen työt jatkuivat uutisen julkaisuhetkellä.",
      en: "Yle reported that the test area was complete while work on the service and support building was still underway."
    },
    sourceUrl: "https://yle.fi/a/74-20247775"
  },
  {
    date: "2026-09-21",
    title: {
      fi: "Jyväskylän kaupungin Majajärven asemakaavasivu",
      en: "City of Jyväskylä's Majajärvi zoning page"
    },
    summary: {
      fi: "Kaupungin julkinen sivu kokoaa Majajärven asemakaavaan liittyvää aineistoa.",
      en: "The city's public page collects material related to the Majajärvi local plan."
    },
    sourceUrl: "https://news.google.com/rss/articles/CBMirgFBVV95cUxOTlpsUkNhVUY2UTJObTFHOC1JZTEtbk9QMmhXRFFTSEJHSHFxaDBXNlhyRlJQelFHSkF2Y0VDYmxuSmo2LTJVVF9qSWxZdmU5SC1Lck1JREU2akV6OWVsM2pta0JzdWU1U1BYQnVLVVZ5ZGRURFBnX0RKNnk5UV9IWWl3eXBFa3c2Y09iYjdTNFUxVjZxNEs3U2NTYzZGbDhyUzFpNW1iWHJWVDhXZWc?oc=5"
  },
  {
    date: "2026-07-31",
    title: {
      fi: "Korkein hallinto-oikeus hylkäsi hanketta koskeneet valitusluvat",
      en: "Supreme Administrative Court rejected leave to appeal in the project"
    },
    summary: {
      fi: "Ylen uutisen mukaan hankkeen rakentamisen oli määrä käynnistyä päätöksen jälkeen lähiviikkoina.",
      en: "Yle reported that construction was expected to begin in the weeks following the decision."
    },
    sourceUrl: "https://news.google.com/rss/articles/CBMiQkFVX3lxTFBmdGZvZXFhcFZSZXQtRkhqSUphOFl3R2ZSaWxMX1RjaUxMUHpydjFlcjVfU2E3NUV6cWtOUkFJOFMzQQ?oc=5"
  },
  {
    date: "2026-05-19",
    title: {
      fi: "Viranomaispäätös Majajärven rakennushankkeesta",
      en: "Authority decision on the Majajärvi construction project"
    },
    summary: {
      fi: "Yle kertoo Lupa- ja valvontaviraston ratkaisusta, joka koski vaatimusta rakennustöiden keskeyttämisestä.",
      en: "Yle reports on the Finnish Supervisory Agency's decision concerning a request to halt construction."
    },
    sourceUrl: "https://yle.fi/a/74-20223985"
  }
];
