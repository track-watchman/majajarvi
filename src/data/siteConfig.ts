export type CalendarSourceMode = "manual" | "embed" | "link" | "feed";

export const calendarConfig: {
  sourceMode: CalendarSourceMode;
  embedUrl: string;
  shareUrl: string;
  feedUrl: string;
  submissionEndpoint: string;
  web3FormsAccessKey: string;
} = {
  // Select "embed", "link", or "feed" when a public calendar source is ready.
  sourceMode: "manual",
  // Public Google Calendar iframe URL. The embed is displayed read-only.
  embedUrl: "",
  // Public calendar share URL, also usable for Proton Calendar.
  shareUrl: "",
  // HTTPS ICS or JSON feed URL. Feed servers must allow browser CORS requests.
  feedUrl: "",
  // Web3Forms access keys are public by design; restrict the key to your site if your plan supports it.
  web3FormsAccessKey: "fe66f1f4-c393-4a14-9664-86138cef510f",
  submissionEndpoint: "https://api.web3forms.com/submit"
};
