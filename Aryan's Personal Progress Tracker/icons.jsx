/* global React */
// Inline SVG icon set — line, 1.7 stroke, 24x24.
const I = (paths, fill = "none") => (props) =>
  React.createElement(
    "svg",
    { className: "ico", viewBox: "0 0 24 24", fill, stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", ...props },
    paths
  );

const HomeIcon       = I(<React.Fragment><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9h14v-9"/><path d="M10 19v-5h4v5"/></React.Fragment>);
const PlusIcon       = I(<React.Fragment><path d="M12 5v14M5 12h14"/></React.Fragment>);
const CalendarIcon   = I(<React.Fragment><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></React.Fragment>);
const ChartIcon      = I(<React.Fragment><path d="M4 20V8M10 20v-6M16 20v-9M22 20H2"/></React.Fragment>);
const TrophyIcon     = I(<React.Fragment><path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M5 5H3v2a3 3 0 0 0 4 3M19 5h2v2a3 3 0 0 1-4 3M9 18h6M10 14v4M14 14v4M8 21h8"/></React.Fragment>);
const FlameIcon      = I(<React.Fragment><path d="M12 3s4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 1-3s-1 4 2 4c0 0 0-3 1-5 1 2 2 4 2 4"/></React.Fragment>);
const SparkIcon      = I(<React.Fragment><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></React.Fragment>);
const SettingsIcon   = I(<React.Fragment><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.7a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15 4.7a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9c.4.6 1 1 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></React.Fragment>);
const CheckIcon      = I(<React.Fragment><path d="M5 12l5 5L20 7"/></React.Fragment>);
const ArrowRightIcon = I(<React.Fragment><path d="M5 12h14M13 6l6 6-6 6"/></React.Fragment>);
const ArrowLeftIcon  = I(<React.Fragment><path d="M19 12H5M11 6l-6 6 6 6"/></React.Fragment>);
const XIcon          = I(<React.Fragment><path d="M6 6l12 12M18 6l-12 12"/></React.Fragment>);
const FilterIcon     = I(<React.Fragment><path d="M3 5h18M6 12h12M10 19h4"/></React.Fragment>);
const BellIcon       = I(<React.Fragment><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0"/></React.Fragment>);
const EditIcon       = I(<React.Fragment><path d="M14 4l6 6L9 21H3v-6L14 4Z"/></React.Fragment>);
const ClockIcon      = I(<React.Fragment><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></React.Fragment>);

Object.assign(window, {
  HomeIcon, PlusIcon, CalendarIcon, ChartIcon, TrophyIcon, FlameIcon, SparkIcon,
  SettingsIcon, CheckIcon, ArrowRightIcon, ArrowLeftIcon, XIcon, FilterIcon,
  BellIcon, EditIcon, ClockIcon
});
