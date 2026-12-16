import { localeString, localeStringList, localeText } from "./locale";
import { mediaItem } from "./media";
import { mediaSection, spacer, textSection } from "./sections";
import { project } from "./project";
import { faq, siteSettings, testimonial } from "./site";
import { textTypes } from "./texts";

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
  ...textTypes,
];
