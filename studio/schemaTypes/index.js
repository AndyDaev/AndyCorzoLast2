import { localeString, localeStringList, localeText } from "./locale";
import { mediaItem } from "./media";
import { mediaSection, spacer, textSection } from "./sections";
import { project } from "./project";
import { faq, siteSettings, testimonial } from "./site";

export const schemaTypes = [
  localeString,
  localeText,
  localeStringList,
  mediaItem,
  textSection,
  mediaSection,
  spacer,
  project,
  siteSettings,
  faq,
  testimonial,
];
